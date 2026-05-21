import { Text } from '../components/Text';

function About() {
  return (
    <div className='h-180'>
      <Text
        size="title"
        color="primary"
        text="О нас"
        className="font-bold block text-center mt-10"
      />
      <Text
        size="medium"
        color="primary"
        text="Мы там....."
        className="block text-center mt-10"
      />
    </div>
  );
}

export default About;