declare namespace API {
  type AccessToken = {
    /** Token */
    token?: string;
    /** Expires In */
    expires_in?: number;
  };

  type AccountLogin = {
    /** Username */
    username?: string;
    /** Password */
    password?: string;
    /** Mobile */
    mobile?: string;
    /** Captcha */
    captcha?: string;
  };

  type allRolesOptionsApiV1AdminRoleAllGetParams = {
    user_id?: number;
  };

  type BodyAvatarUploadApiV1AdminUserAvatarUploadPut = {
    /** Avatar */
    avatar: string;
  };

  type BodyPhotoUploadApiV1AdminUserPhotoUploadPost = {
    /** File */
    file: string;
  };

  type ChangePassword = {
    /** Username */
    username: string;
    /** New Password */
    new_password: string;
  };

  type CreateDevice = {
    /** Name */
    name: string;
    /** Family */
    family: number;
    /** Building */
    building?: number;
    /** Floor */
    floor?: number;
    /** Direction */
    direction?: number;
    /** Ip Address */
    ip_address: string;
    /** Username */
    username: string;
    /** Password */
    password: string;
  };

  type CreateRole = {
    /** Role Name */
    role_name: string;
    /** Role Status */
    role_status?: boolean;
    /** Role Desc */
    role_desc?: string;
  };

  type CreateUser = {
    /** Username */
    username: string;
    /** Password */
    password: string;
    /** User Phone */
    user_phone?: string;
    /** User Email */
    user_email?: string;
    /** User Status */
    user_status?: boolean;
    /** Remarks */
    remarks?: string;
    /** Roles */
    roles?: number[];
  };

  type CurrentUser = {
    /** Code status code */
    code: number;
    /** Message message */
    message: string;
    data: UserInfo;
  };

  type deleteRoleApiV1AdminRoleDeleteParams = {
    role_id: number;
  };

  type deviceDelApiV1DeviceDeviceDeleteParams = {
    id: number;
  };

  type DeviceItem = {
    /** Name */
    name: string;
    /** Family */
    family: number;
    /** Building */
    building?: number;
    /** Floor */
    floor?: number;
    /** Direction */
    direction?: number;
    /** Ip Address */
    ip_address: string;
    /** Username */
    username: string;
    /** Password */
    password: string;
    /** Id */
    id: number;
    /** Key */
    key: number;
    /** Create Time */
    create_time: string;
    /** Update Time */
    update_time: string;
  };

  type deviceListApiV1DeviceDeviceGetParams = {
    pageSize?: number;
    current?: number;
    name?: string;
    family?: number;
    building?: number;
    floor?: number;
    direction?: number;
    ip_address?: string;
    username?: string;
    create_time?: string;
    update_time?: string;
  };

  type DeviceListData = {
    /** Success status code */
    success: boolean;
    /** Data */
    data: DeviceItem[];
    /** Total total */
    total: number;
  };

  type getAllRoleApiV1AdminRoleGetParams = {
    pageSize?: number;
    current?: number;
    role_name?: string;
    role_status?: boolean;
    create_time?: string[];
  };

  type HTTPValidationError = {
    /** Detail */
    detail?: ValidationError[];
  };

  type MobileLogin = {
    /** Mobile */
    mobile?: string;
    /** Captcha */
    captcha?: string;
  };

  type ModifyMobile = {
    /** Mobile phone number */
    mobile: string;
    /** Captcha 6-digit verification code */
    captcha: string;
  };

  type RoleItem = {
    /** Id */
    id: number;
    /** Key */
    key: number;
    /** Role Name */
    role_name: string;
    /** Role Status */
    role_status?: boolean;
    /** Role Desc */
    role_desc?: string;
    /** Create Time */
    create_time: string;
    /** Update Time */
    update_time: string;
  };

  type RoleList = {
    /** Success status code */
    success: boolean;
    /** Data */
    data: RoleItem[];
    /** Total total */
    total: number;
  };

  type SetRole = {
    /** User Id */
    user_id: number;
    /** Roles Role */
    roles?: number[];
  };

  type UpdateDevice = {
    /** Name */
    name: string;
    /** Family */
    family: number;
    /** Building */
    building?: number;
    /** Floor */
    floor?: number;
    /** Direction */
    direction?: number;
    /** Ip Address */
    ip_address: string;
    /** Username */
    username: string;
    /** Password */
    password: string;
    /** Id */
    id: number;
  };

  type UpdateRole = {
    /** Id */
    id: number;
    /** Role Name */
    role_name: string;
    /** Role Status */
    role_status?: boolean;
    /** Role Desc */
    role_desc?: string;
  };

  type UpdateUser = {
    /** Id */
    id: number;
    /** Username */
    username?: string;
    /** Password */
    password?: string;
    /** User Phone */
    user_phone?: string;
    /** User Status */
    user_status?: boolean;
    /** Remarks */
    remarks?: string;
    /** Full Name */
    full_name: string;
  };

  type UpdateUserInfo = {
    /** Nickname */
    nickname?: string;
    /** User Email */
    user_email?: string;
    /** Header Img */
    header_img?: string;
    /** User Phone phone number */
    user_phone?: string;
    /** Password password */
    password?: string;
  };

  type userDelApiV1AdminUserDeleteParams = {
    user_id: number;
  };

  type UserInfo = {
    /** Username */
    username: string;
    /** Age */
    age?: number;
    /** User Type */
    user_type: boolean;
    /** Nickname */
    nickname?: string;
    /** User Phone */
    user_phone?: string;
    /** User Email */
    user_email?: string;
    /** Full Name */
    full_name?: string;
    /** Scopes */
    scopes?: string[];
    /** User Status */
    user_status: boolean;
    /** Header Img */
    header_img?: string;
    /** Sex */
    sex: number;
  };

  type userListApiV1AdminUserGetParams = {
    pageSize?: number;
    current?: number;
    username?: string;
    user_phone?: string;
    user_status?: boolean;
    create_time?: string[];
  };

  type UserListData = {
    /** Success status code */
    success: boolean;
    /** Data */
    data: UserListItem[];
    /** Total total */
    total: number;
  };

  type UserListItem = {
    /** Key */
    key: number;
    /** Id */
    id: number;
    /** Username */
    username: string;
    /** Age */
    age?: number;
    /** User Type */
    user_type: boolean;
    /** Nickname */
    nickname?: string;
    /** User Phone */
    user_phone?: string;
    /** User Email */
    user_email?: string;
    /** Full Name */
    full_name?: string;
    /** User Status */
    user_status: boolean;
    /** Header Img */
    header_img?: string;
    /** Sex */
    sex: number;
    /** Remarks */
    remarks?: string;
    /** Create Time */
    create_time: string;
    /** Update Time */
    update_time: string;
  };

  type UserLoginResponse = {
    /** Code status code */
    code: number;
    /** Message message */
    message: string;
    data: AccessToken;
  };

  type ValidationError = {
    /** Location */
    loc: (string | number)[];
    /** Message */
    msg: string;
    /** Error Type */
    type: string;
  };
}
