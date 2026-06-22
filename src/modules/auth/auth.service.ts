import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { CustomerRepository } from 'src/models/customer/customer.repository';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class AuthService {
  constructor(
    private readonly customerRepository : CustomerRepository,
    private readonly  jwtService: JwtService
  ){}
async register(registerDto:RegisterDto)
{
  //1 check if user Exist
 const userExist = await this.customerRepository.getOne({email:registerDto.email})
  //2 if yes throw Error
  if(userExist)throw new ConflictException('user already Exist')
  //3 preper Data [hash pass & encipher phoneNumber]
  //4 send email to verify account 
  //5 save otp & userData into cache
  //6 when verify account ==> create user into DB 
  return await this.customerRepository.create(registerDto)
  }
  async login(loginDto:LoginDto){
    //1 check userExist 
    const customer = await this.customerRepository.getOne({email:loginDto.email})
    //2 if no throw Error 
    if (!customer)throw new NotFoundException('user not found')
    //3.comper password 
    //4.if false throe Error 
    //5.generate Token
   const accessToken = this.jwtService.sign({
    sub:customer._id,
    role:customer['role']})
    const refreshToken = this.jwtService.sign({
    sub:customer._id,
    role:customer['role']},{expiresIn:'7d'})
    return {accessToken,refreshToken}
  }
}
