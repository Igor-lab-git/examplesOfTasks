import Carousel from "./Carousel";

interface CarouselItem {
  id: number;
  image: string;
  title?: string;
}

const items: CarouselItem[] = [
  { id: 1, image: '/img/1.jpg', title: 'Первый слайд' },
  { id: 2, image: '/img/2.jpg', title: 'Второй слайд' },
  { id: 3, image: '/img/3.jpg', title: 'Третий слайд' },
];

export const ListPosts = () => {
  return (
     <div>
      <p>View pictures</p>
      {/*  Works, since Carousel is a Client Component */}
      <Carousel items={items}/>
    </div>
  )
}
