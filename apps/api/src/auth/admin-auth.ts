import { BadRequestException, Body, CanActivate, Controller, ExecutionContext, Get, Header, Injectable, Module, Post, Req, Res, ServiceUnavailableException, UnauthorizedException, UseGuards } from '@nestjs/common';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { generateRegistrationOptions, generateAuthenticationOptions, verifyRegistrationResponse, verifyAuthenticationResponse, type RegistrationResponseJSON, type AuthenticationResponseJSON } from '@simplewebauthn/server';
import { createHash, randomBytes } from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { DatabaseModule, DatabaseService } from '../database/database.module';

const digest = (value: string) => createHash('sha256').update(value).digest('hex');
const token = () => randomBytes(32).toString('base64url');
const minutes = (n: number) => new Date(Date.now() + n * 60000);

function origin() {
  const value = process.env.ADMIN_ORIGIN;
  if (!value) throw new ServiceUnavailableException();
  const url = new URL(value);
  const local = ['127.0.0.1', 'localhost'].includes(url.hostname) && process.env.NODE_ENV !== 'production';
  if (url.origin !== value || !(url.protocol === 'https:' || (local && url.protocol === 'http:')))
    throw new ServiceUnavailableException();
  return url;
}
function cookieName(kind: string) {
  return (origin().protocol === 'https:' ? '__Host-' : '') + 'cfc-' + kind;
}
function cookie(req: IncomingMessage, kind: string) {
  const prefix = cookieName(kind) + '=';
  return req.headers.cookie?.split(';').map(item => item.trim()).find(item => item.startsWith(prefix))?.slice(prefix.length) || '';
}
function setCookie(res: ServerResponse, kind: string, value: string, seconds: number) {
  const secure = origin().protocol === 'https:' ? '; Secure' : '';
  res.setHeader('Set-Cookie', cookieName(kind) + '=' + value + '; Path=/; HttpOnly; SameSite=Strict; Max-Age=' + seconds + secure);
}
function requireOrigin(req: IncomingMessage) {
  if (req.headers.origin !== origin().origin) throw new UnauthorizedException();
}

@Injectable()
export class AdminGuard implements CanActivate {
  constructor(private readonly db: DatabaseService) {}
  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<IncomingMessage>();
    if (!['HEAD','GET','OPTIONS'].includes(request.method || '')) requireOrigin(request);
    const session = await this.db.adminSession.findFirst({where:{
      digest:digest(cookie(request,'session')), expires:{gt:new Date()}, admin:{disabled:false}
    }});
    if (!session) throw new UnauthorizedException();
    return true;
  }
}

@Controller({path:'admin/auth', version:'1'})
@UseGuards(ThrottlerGuard)
class AdminController {
  constructor(private readonly db: DatabaseService) {}

  @Post('options')
  @Header('Cache-Control','no-store')
  async options(@Req() req: IncomingMessage, @Res({passthrough:true}) res: ServerResponse,
                @Body() body: {invite?:string}) {
    requireOrigin(req);
    const rpID = origin().hostname;
    const invite = body?.invite;
    let admin;
    if (invite !== undefined) {
      if (typeof invite !== 'string' || invite.length !== 43) throw new UnauthorizedException();
      admin = await this.db.admin.findFirst({where:{inviteHash:digest(invite),inviteExpires:{gt:new Date()},disabled:false,credentialId:null}});
      if (!admin) throw new UnauthorizedException();
    }
    const options = admin ? await generateRegistrationOptions({
      rpID,rpName:'Calicut FC CMS',userName:admin.email,userID:new TextEncoder().encode(admin.id),
      authenticatorSelection:{residentKey:'required',userVerification:'required'},attestationType:'none'
    }) : await generateAuthenticationOptions({rpID,userVerification:'required'});
    const secret = token();
    await this.db.$transaction([
      this.db.adminChallenge.deleteMany({where:{expires:{lte:new Date()}}}),
      this.db.adminSession.deleteMany({where:{expires:{lte:new Date()}}}),
      this.db.adminChallenge.create({data:{digest:digest(secret),purpose:admin?.inviteHash || 'login',
        adminId:admin?.id, challenge:options.challenge, expires:minutes(5)}})
    ]);
    setCookie(res,'challenge',secret,300);
    return options;
  }

  @Post('verify')
  @Header('Cache-Control','no-store')
  async verify(@Req() req: IncomingMessage, @Res({passthrough:true}) res: ServerResponse,
               @Body() response: RegistrationResponseJSON | AuthenticationResponseJSON) {
    requireOrigin(req);
    if (typeof response?.id !== 'string') throw new BadRequestException();
    const secretHash = digest(cookie(req,'challenge'));
    const pending = await this.db.adminChallenge.findUnique({where:{digest:secretHash}});
    const consumed = await this.db.adminChallenge.deleteMany({where:{digest:secretHash}});
    if (!consumed.count) throw new UnauthorizedException();
    if (!pending || pending.expires <= new Date()) throw new UnauthorizedException();
    const expected = {expectedChallenge:pending.challenge, expectedOrigin:origin().origin, expectedRPID:origin().hostname, requireUserVerification:true};
    const session = token();
    if (pending.adminId) {
      const verification = await verifyRegistrationResponse({...expected,response:response as RegistrationResponseJSON}).catch(()=>null);
      if (!verification?.verified || !verification.registrationInfo) throw new UnauthorizedException();
      const key = verification.registrationInfo.credential;
      await this.db.$transaction(async tx => {
        const change = await tx.admin.updateMany({where:{id:pending.adminId!,disabled:false,credentialId:null,
          inviteHash:pending.purpose,inviteExpires:{gt:new Date()}},data:{credentialId:key.id,
          publicKey:Buffer.from(key.publicKey),counter:key.counter,inviteHash:null,inviteExpires:null}});
        if (!change.count) throw new UnauthorizedException();
        await tx.adminSession.create({data:{digest:digest(session),adminId:pending.adminId!,expires:minutes(480)}});
      });
    } else {
      const admin = await this.db.admin.findUnique({where:{credentialId:response.id}});
      if (!admin?.publicKey || admin.disabled) throw new UnauthorizedException();
      const verification = await verifyAuthenticationResponse({...expected,response:response as AuthenticationResponseJSON,
        credential:{id:response.id,publicKey:new Uint8Array(admin.publicKey),counter:Number(admin.counter)}}).catch(()=>null);
      if (!verification?.verified) throw new UnauthorizedException();
      await this.db.$transaction(async tx => {
        const change = await tx.admin.updateMany({where:{id:admin.id,disabled:false,counter:admin.counter},data:{counter:verification.authenticationInfo.newCounter}});
        if (!change.count) throw new UnauthorizedException();
        await tx.adminSession.create({data:{digest:digest(session),adminId:admin.id,expires:minutes(480)}});
      });
    }
    setCookie(res,'session',session,28800);
    return {authenticated:true};
  }

  @Get('session')
  @UseGuards(AdminGuard)
  @Header('Cache-Control','no-store')
  session() { return {authenticated:true}; }

  @Post('logout')
  async logout(@Req() req: IncomingMessage, @Res({passthrough:true}) res: ServerResponse) {
    requireOrigin(req);
    await this.db.adminSession.deleteMany({where:{digest:digest(cookie(req,'session'))}});
    setCookie(res,'session','',0);
    return {authenticated:false};
  }
}

@Module({imports:[DatabaseModule,ThrottlerModule.forRoot([{ttl:60000,limit:60}])],controllers:[AdminController],providers:[AdminGuard],exports:[AdminGuard]})
export class AdminAuthModule {}
