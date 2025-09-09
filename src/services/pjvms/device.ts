// @ts-ignore
/* eslint-disable */
import { request } from '@umijs/max';

/** Device List Get All Devices
:return: GET /api/v1/device/device */
export async function deviceListApiV1DeviceDeviceGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.deviceListApiV1DeviceDeviceGetParams,
  options?: { [key: string]: any },
) {
  return request<API.DeviceListData>('/api/v1/device/device', {
    method: 'GET',
    params: {
      // pageSize has a default value: 10
      pageSize: '10',
      // current has a default value: 1
      current: '1',

      ...params,
    },
    ...(options || {}),
  });
}

/** Update Device Update device information
:param post:
:return: PUT /api/v1/device/device */
export async function deviceUpdateApiV1DeviceDevicePut(
  body: API.UpdateDevice,
  options?: { [key: string]: any },
) {
  return request<any>('/api/v1/device/device', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** Device Add Device Add
:param post: CreateDevice
:return: POST /api/v1/device/device */
export async function deviceAddApiV1DeviceDevicePost(
  body: API.CreateDevice,
  options?: { [key: string]: any },
) {
  return request<any>('/api/v1/device/device', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** Device Delete Device Delete
:param req:
:return: DELETE /api/v1/device/device */
export async function deviceDelApiV1DeviceDeviceDelete(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.deviceDelApiV1DeviceDeviceDeleteParams,
  options?: { [key: string]: any },
) {
  return request<any>('/api/v1/device/device', {
    method: 'DELETE',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}
