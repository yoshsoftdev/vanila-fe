import { useState, useRef, memo } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Button, Input, message, Modal, Popconfirm, Typography } from 'antd';
import ProTable from '@ant-design/pro-table';
import type { ProColumnType, ActionType } from '@ant-design/pro-table';
import { ModalForm, DrawerForm, ProFormText, ProForm, ProFormSelect } from '@ant-design/pro-form';
import {
  deviceDelApiV1DeviceDeviceDelete,
  deviceAddApiV1DeviceDevicePost,
  deviceUpdateApiV1DeviceDevicePut,
  deviceListApiV1DeviceDeviceGet,
} from '@/services/pjvms/device';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';



export default memo(() => {
  const actionRef = useRef<ActionType>();
  const [addVisible, setAddVisible] = useState(false);
  const [editVisible, setEditVisible] = useState(false);
  const [DeviceData, setDeviceData] = useState<API.DeviceItem>();
  // const [UnlockDoor, setUnlockDoor] = useState<API.unlockDoorApiV1CommonUnlockPutParams>();

  // Creating a Role
  const createData = async (values: API.CreateDevice) => {
    const result = await deviceAddApiV1DeviceDevicePost(values);
    if (result.code === 200) {
      // close the window
      setAddVisible(false);
      // refresh the list
      actionRef.current?.reload();
      message.success(result.message);
    } else {
      message.error(result.message);
    }
  };

  // Delete
  const deleteData = async (d: API.DeviceItem) => {
    const result = await deviceDelApiV1DeviceDeviceDelete({ id: d.id });
    if (result.code === 200) {
      // refresh the list
      actionRef.current?.reload();
      message.success(result.message);
    } else {
      message.error(result.message);
    }
  };

  // Modify
  const updateData = async (d: API.UpdateDevice) => {
    if (DeviceData) {
      d.id = DeviceData.id;
      const result = await deviceUpdateApiV1DeviceDevicePut(d);
      if (result.code === 200) {
        // refresh the list
        actionRef.current?.reload();
        setEditVisible(false);
        message.success(result.message);
      } else {
        message.error(result.message);
      }
    }
  };



  // const unlockDoor = async (d: API.unlockDoorApiV1CommonUnlockPutParams) => {
  //   if (DeviceData) {
  //     d.device_id = DeviceData.id
  //   const result = await unlockDoorApiV1CommonUnlockPut(d);
  //   if (result.code === 200) {
  //     // refresh the list
  //     actionRef.current?.reload();
  //     setUnlockDoor(d);
  //     message.success(result.message);
  //   } else {
  //     message.error(result.message);
  //   }
  // };

  // Modify the character status
  // const changeRoleStatus = async (d: ROLE.RoleItem) => {
  //   d.role_status = !d.role_status;
  //   const result = await roleUpdate(d);
  //   if (result.code === 200) {
  //     // refresh the list
  //     actionRef.current?.reload();
  //     message.success(result.message);
  //   } else {
  //     message.success(result.message);
  //   }
  // };

  // Define the header
  const columns: ProColumnType<API.DeviceItem>[] = [
    {
      title: 'Name',
      dataIndex: 'name',
      tip: 'Name is unique key',
    },
    {
      title: 'Floor',
      dataIndex: 'floor',
      valueEnum: {
        1: 'Floor-1',
        2: 'Floor-2',
        3: 'Floor-3',
        4: 'Floor-4',
        5: 'Floor-5',
        6: 'Floor-6',
      },
    },
    {
      title: 'Direction',
      dataIndex: 'direction',
      valueEnum: {
        1: 'None',
        2: 'In',
        3: 'Out',
      },
    },
    {
      title: 'Building',
      dataIndex: 'building',
      valueEnum: {
        1: 'Gedung DC',
        2: 'Gedung Pengelola',
      },
    },
    {
      title: 'Device Family',
      dataIndex: 'family',
      width: 100,
      valueEnum: {
        0: { text: 'Unknown', status: 'Warning' },
        1: { text: 'Hikvision', status: 'Error' },
        2: { text: 'Legrand', status: 'Success' },
      },
    },
    {
      title: 'IP Address',
      dataIndex: 'ip_address',
    },
    {
      title: 'Username',
      dataIndex: 'username',
    },
    {
      title: 'Actionable',
      valueType: 'option',
      width: 200,
      render: (_dom, d) => {
        return [
          // <Button
          //   key={'disable'}
          //   type={d.role_status ? 'link' : 'link'}
          //   danger={d.role_status}
          //   onClick={() => changeRoleStatus(d)}
          // >
          //   {d.role_status ? 'Disable' : 'Enable'}
          // </Button>,
          <Button
            key={'edit'}
            type="dashed"
            shape="round"
            onClick={() => {
              setDeviceData(d);
              setEditVisible(true);
            }}
          >
            Edit
          </Button>,
          
          // <Button
          //   key={'set_access'}
          //   onClick={() => history.push({ pathname: '/admin/set/access', state: d })}
          //   type="link"
          // >
          //   Permission
          // </Button>,
          <Popconfirm
            key={'delete'}
            title="Are you sure want to Delete this data?"
            onConfirm={() => deleteData(d)}
            placement="leftTop"
          >
            <Button danger type="primary" shape="default">
              <DeleteOutlined />
            </Button>
          </Popconfirm>,
        ];
      },
    },
  ];
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const textVerification = "Ambil log passrecord dari access door"
  const [verification, setVerification] = useState<string>('')
  
  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = async() => {
    if (textVerification === verification) {
      console.log("VERIFIKASI BERHASIL")
      await logDevApiV1CommonLogDeviceGet()
      setIsModalOpen(false)
    } else {
      console.log("VERIFIKASI GAGAL")
      setIsModalOpen(false)
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <PageContainer>
      {/* <Modal title="Log Passrecord" open={isModalOpen} onOk={handleOk} onCancel={handleCancel}>
        <p>Anda yakin ingin mengambil seluruh Log Passrecord ? Log akan diambil dari seluruh Access Door. Ini akan memakan waktu. Jika anda yakin, Ketikan kalimat dibawah ini</p>
        <p></p>
        <Typography.Text strong>"Ambil log passrecord dari access door"</Typography.Text>
        <Input type='text' name={verification} value={verification} onChange={((e) => {setVerification(e.target.value)})} />
      </Modal> */}

      <ProTable
        headerTitle="All Data"
        actionRef={actionRef}
        columns={columns}
        size="small"
        cardProps={{ bodyStyle: { paddingBottom: 0, paddingTop: 0 } }}
        pagination={{ defaultPageSize: 10, showSizeChanger: true }}
        locale={{ emptyText: 'Insufficient permission' }}
        request={async (params) => deviceListApiV1DeviceDeviceGet({ ...params })}
        toolBarRender={() => [
          <Button key="add_data" type="primary" onClick={() => setAddVisible(true)}>
            Add New
          </Button>,
          
        //   <Popconfirm
        //   title="Anda yakin ingin mengambil Log Passrecord ?"
        //   onConfirm={showModal}
        //   onOpenChange={() => console.log('open change')}
        // >
        //   <Button type="primary">Get All Log</Button>
        // </Popconfirm>
        //   <Button
        //   key="get_log"
        //   type="primary"
        //   onClick={() => logDevApiV1CommonLogDeviceGet()}
        //   style={{
        //     marginRight: 20,
        //   }}
        // >
        //   {/* <PlusOutlined /> */}
        //   Get Logs from Device
        // </Button>
        ]}
      />
      <ModalForm
        title={'Add New'}
        visible={addVisible}
        width={500}
        submitter={{ searchConfig: { submitText: 'Save' } }}
        onFinish={createData}
        modalProps={{
          destroyOnClose: true,
          mask: true,
          onCancel: () => setAddVisible(false),
        }}
      >
        <ProForm.Item>
          <ProFormText
            name={'name'}
            label={'Name'}
            placeholder={'Input name'}
            rules={[
              {
                required: true,
                message: 'Please enter the Name!',
              },
            ]}
          />
          <ProForm.Group>
            <ProFormSelect
              options={[
                {
                  value: '1',
                  label: 'Gedung DC',
                },
                {
                  value: '2',
                  label: 'Gedung Pengelola',
                },
              ]}
              name="building"
              label={`Building`}
              placeholder={'Select...'}
            />
            <ProFormSelect
              name={'floor'}
              label={'Floor'}
              placeholder={'Select...'}
              options={[
                {
                  value: '1',
                  label: 'Floor-1',
                },
                {
                  value: '2',
                  label: 'Floor-2',
                },
                {
                  value: '3',
                  label: 'Floor-3',
                },
                {
                  value: '4',
                  label: 'Floor-4',
                },
                {
                  value: '5',
                  label: 'Floor-5',
                },
                {
                  value: '6',
                  label: 'Floor-6',
                },
              ]}
            />
            <ProFormSelect
              options={[
                {
                  value: '1',
                  label: 'None',
                },
                {
                  value: '2',
                  label: 'In',
                },
                {
                  value: '3',
                  label: 'Out',
                },
              ]}
              name="direction"
              label={`Direction`}
              placeholder={'Select...'}
            />
          </ProForm.Group>
          <ProForm.Group>
            <ProFormSelect
              options={[
                {
                  value: '1',
                  label: 'Hikvision',
                },
                {
                  value: '2',
                  label: 'Legrand',
                },
              ]}
              name="family"
              label={`Select...`}
              rules={[
                {
                  required: true,
                  message: 'Please select device family!',
                },
              ]}
            />
            <ProFormText
              name={'ip_address'}
              label={'IP Address'}
              placeholder={'IP Address'}
              rules={[
                {
                  required: true,
                  message: 'Please enter IP Address in IPv4 format!',
                },
              ]}
            />
          </ProForm.Group>
          <ProForm.Group>
            <ProFormText
              name={'username'}
              label={'Username'}
              placeholder={'username'}
              rules={[
                {
                  required: true,
                  message: 'Please enter device username!',
                },
              ]}
            />

            <ProFormText.Password
              name={'password'}
              label={'Password'}
              placeholder={'password'}
              rules={[
                {
                  required: true,
                  message: 'Please enter password!',
                },
              ]}
            />
          </ProForm.Group>
        </ProForm.Item>
        {/* <ProFormSwitch
          label={'Never enabled by default'}
          name={'role_status'}
          initialValue={false}
        /> */}
        {/* <ProForm.Item label="Description">
          <ProFormTextArea
            name="role_desc"
            fieldProps={{ maxLength: 30, showCount: true }}
            rules={[{ max: 30, message: 'Description length input within 30 characters' }]}
          />
        </ProForm.Item> */}
      </ModalForm>
      <DrawerForm
        title={'Editor'}
        visible={editVisible}
        width={500}
        submitter={{ searchConfig: { submitText: 'Save' } }}
        initialValues={DeviceData}
        onFinish={updateData}
        drawerProps={{
          destroyOnClose: true,
          mask: true,
          onClose: () => setEditVisible(false),
        }}
      >
        <ProForm.Item>
          <ProFormText
            name={'name'}
            label={'Name'}
            placeholder={'Input name'}
            rules={[
              {
                required: true,
                message: 'Please enter the Name!',
              },
            ]}
          />
          <ProForm.Group>
            <ProFormSelect
              options={[
                {
                  value: '1',
                  label: 'Gedung DC',
                },
                {
                  value: '2',
                  label: 'Gedung Pengelola',
                },
              ]}
              name="building"
              label={`Building`}
              placeholder={'Select...'}
            />
            <ProFormSelect
              name={'floor'}
              label={'Floor'}
              placeholder={'Select...'}
              options={[
                {
                  value: '1',
                  label: 'Floor-1',
                },
                {
                  value: '2',
                  label: 'Floor-2',
                },
                {
                  value: '3',
                  label: 'Floor-3',
                },
                {
                  value: '3',
                  label: 'Floor-3',
                },
                {
                  value: '4',
                  label: 'Floor-4',
                },
                {
                  value: '5',
                  label: 'Floor-5',
                },
                {
                  value: '6',
                  label: 'Floor-6',
                },
              ]}
            />
            <ProFormSelect
              options={[
                {
                  value: '1',
                  label: 'None',
                },
                {
                  value: '2',
                  label: 'In',
                },
                {
                  value: '3',
                  label: 'Out',
                },
              ]}
              name="direction"
              label={`Direction`}
              placeholder={'Select...'}
            />
          </ProForm.Group>
          <ProForm.Group>
            <ProFormSelect
              options={[
                {
                  value: '1',
                  label: 'Hikvision',
                },
                {
                  value: '2',
                  label: 'Legrand',
                },
              ]}
              name="family"
              label={`Select...`}
              rules={[
                {
                  required: true,
                  message: 'Please select device family!',
                },
              ]}
            />
            <ProFormText
              name={'ip_address'}
              label={'IP Address'}
              placeholder={'IP Address'}
              rules={[
                {
                  required: true,
                  message: 'Please enter IP Address in IPv4 format!',
                },
              ]}
            />
          </ProForm.Group>
          <ProForm.Group>
            <ProFormText
              name={'username'}
              label={'Username'}
              placeholder={'username'}
              rules={[
                {
                  required: true,
                  message: 'Please enter device username!',
                },
              ]}
            />

            <ProFormText.Password
              name={'password'}
              label={'Password'}
              placeholder={'password'}
              rules={[
                {
                  required: true,
                  message: 'Please enter password!',
                },
              ]}
            />
          </ProForm.Group>
        </ProForm.Item>
      </DrawerForm>
    </PageContainer>
  );
});
