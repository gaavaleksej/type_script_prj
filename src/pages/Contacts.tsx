import { Text } from '../components/Text';

function Contacts() {
  return (
    <div className="h-180 text-center">
      <Text
        size="title"
        color="primary"
        text="Наши контакты:"
        className="font-bold block mt-10"
      />
      <Text
        size="medium"
        color="primary"
        text="Адрес: 3123123"
        className="block mt-10 italic"
      />
      <Text
        size="medium"
        color="primary"
        text="Номер: +794343434343"
        className="block mt-1 italic"
      />
      <Text
        size="medium"
        color="primary"
        text="Адрес эл почты: 1232132"
        className="block mt-1 italic"
      />
    </div>
  );
}

export default Contacts;