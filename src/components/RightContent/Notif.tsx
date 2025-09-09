
import { getListNamaPerson } from '@/util';
import { Button, Flex, Input, message, notification, Select, Typography } from 'antd';
import Paragraph from 'antd/es/typography/Paragraph';
import moment from 'moment';
import { memo, useEffect, useState } from 'react';
import '../../pages/style.css';

type NotificationType = 'success' | 'info' | 'warning' | 'error';

interface Notification {
  id: number;
  priority_level: string;
  message: string;
  title: string;
  alert_type: 'kebakaran' | 'gempa' | 'abnormal';
  alert_description: string;
  person?: number | undefined;
  create_time: string;
}

const Notif = memo(() => {
  const [listPerson, setListPerson] = useState<any>([{ value: 0, label: 'Unknown' }]);

  const alertType = [
    { value: 'kebakaran', label: 'Kebakaran' },
    { value: 'gempa', label: 'Gempa Bumi' },
    { value: 'abnormal', label: 'Abnormal' },
  ];

  const [dataNotif, setDataNotif] = useState([]);
  const [api, contextHolder] = notification.useNotification();

  const handleChange = (e: string, type: string, id: number, setState: any) => {
    setState((prev: any) => {
      return prev.map((item: any) => {
        if (item.id === id) {
          // Cek jika id cocok
          return {
            ...item, // Mengembalikan salinan item yang ada
            [type]: e, // Mengubah nilai berdasarkan type (alert_type atau person)
          };
        }
        return item; // Kembalikan item tanpa perubahan jika id tidak cocok
      });
    });
  };

  const filterOption = (input: string, option?: { label: string; value: string }) =>
    (option?.label ?? '').toLowerCase().includes(input.toLowerCase());

  const getType = (tipe: string) => {
    let tipeColor = 'unknown';
    let text = 'Unknown';
    switch (tipe) {
      case 'urgent':
        tipeColor = 'red';
        text = 'Urgent';
        break;
      case 'info':
        text = 'Info';
        tipeColor = 'blue';
        break;
      default:
        text = 'Unknown';
        tipeColor = 'black';
    }

    return { tipeColor, text };
  };

  const handleFinish = async (values: Notification) => {
    if (!values.alert_type) return message.error('Silahkan isi tipe terlebih dahulu !');
    if (values.alert_type === 'abnormal') {
      // if (!values.person) {
      //   message.error('Person harus diisi!');
      //   return;
      // }

      if (!values.alert_description) {
        message.error('Deskripsi harus diisi!');
        return;
      }
    } else {
      values.alert_description = values.alert_type;
    }

    try {
      const response = await updateNotificationApiV1NotificationNotificationUpdateNotificationPost({
        id: values.id,
        alert_description: values.alert_description,
        alert_type: values.alert_type,
        person: values.person,
      });
      if (response.code === 200) {
        message.success(response.message);
        setDataNotif((prev: any) => prev.filter((val: Notification) => val.id !== values.id));
        api.destroy(values.id);
      } else {
        message.error(response.message);
      }
    } catch (error) {
      message.error('Failed to update notification');
    }
  };

  const openNotificationWithIcon = (
    type: NotificationType,
    value: Notification,
    id: number,
    setNotifData: any,
  ) => {
    api[type]({
      message: (
        <Typography.Title level={4}>
          {value?.priority_level.slice(0, 1).toUpperCase() + value?.priority_level.slice(1)}
        </Typography.Title>
      ),
      duration: null,
      key: value?.id,
      closable: false,
      className: 'ping',
      description: (
        <>
          <Flex vertical gap={2}>
            <Paragraph style={{ margin: 0 }}>
              <Typography.Text strong>{value?.title}</Typography.Text>
              <Typography.Text
                style={{ margin: 0, color: getType(value?.priority_level).tipeColor }}
              >
                {' '}
                {value?.message}{' '}
              </Typography.Text>
              on
              <Typography.Text style={{ margin: 0 }}>
                {' '}
                {moment(value?.create_time).format('LLLL')}.{' '}
              </Typography.Text>
              Make sure to check your CCTV
            </Paragraph>
            <Flex vertical gap={10} align="end">
              <Select
                showSearch
                style={{ width: '100%' }}
                dropdownStyle={{ zIndex: 99999 }}
                placeholder={'Reason'}
                onChange={(e) => handleChange(e, 'alert_type', id, setNotifData)}
                optionFilterProp="children"
                filterOption={filterOption}
                options={alertType}
                defaultValue={value.alert_type}
              />
              {value?.alert_type === 'abnormal' && (
                <Flex gap={10} style={{ width: '100%' }} vertical>
                  <Select
                    showSearch
                    dropdownStyle={{ zIndex: 99999 }}
                    style={{ width: '100%' }}
                    placeholder={'Person'}
                    onChange={(e) => handleChange(e, 'person', id, setNotifData)}
                    optionFilterProp="children"
                    filterOption={filterOption}
                    options={listPerson}
                  />
                  <Input
                    name={'alert_description'}
                    placeholder={'Deskripsi'}
                    onChange={(e) =>
                      handleChange(e.target.value, 'alert_description', id, setNotifData)
                    }
                  />
                </Flex>
              )}
              <Button style={{ width: '100%' }} onClick={() => handleFinish(value)} type="primary">
                Verify
              </Button>
            </Flex>
          </Flex>
        </>
      ),
    });
  };





  return <>{contextHolder}</>;
});

export default Notif;
