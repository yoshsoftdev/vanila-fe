// import { QuestionCircleOutlined } from '@ant-design/icons';
import { SelectLang as UmiSelectLang } from '@umijs/max';
import Notif from './Notif';

export type SiderTheme = 'light' | 'dark';

export const SelectLang = () => {
  return (
    <>
      <Notif />
      <UmiSelectLang
        style={{
          padding: 4,
        }}
        icon={'🌐'}
      />
    </>
  );
};

// export const Question = () => {
//   return (
//     <div
//       style={{
//         display: 'flex',
//         height: 26,
//       }}
//       onClick={() => {
//         window.open('');
//       }}
//     >
//       {/* <QuestionCircleOutlined /> */}
//     </div>
//   );
// };
