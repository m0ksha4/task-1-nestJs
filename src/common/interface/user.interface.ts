import { SYS_GENDER, SYS_PROVIDER, SYS_ROLE } from '../enum/index.enum'
export interface IUser{
userName:string,
email:string,
password:string,
phoneNumber?:string,
gender:SYS_GENDER|undefined,
profilePic:string}

export interface IAdmin{
    userName:string,
email:string,
password:string,
phoneNumber?:string,
gender:SYS_GENDER|undefined,
profilePic:string,
address:string
}

export interface ICustomer{
userName:string,
email:string,
password:string,
phoneNumber?:string,
gender:SYS_GENDER|undefined,
profilePic:string,
isActive:boolean
}
export interface ISeller{
userName:string,
email:string,
password:string,
phoneNumber?:string,
gender:SYS_GENDER|undefined,
profilePic:string,
storeName: string
}

