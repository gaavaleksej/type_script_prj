import { Text } from '../components/Text';
function Home() {
  return (
    <div className='h-180'>
      <Text
        size="title"
        color="primary"
        text="Главная страница"
        className="font-bold block text-center mt-10"
      />
    </div>
  );
}

export default Home;