import CareerTimeline from '../components/sections/CareerTimeline/CareerTimeline';

export const CareerPage = () => (
  <>
    <div className="mx-auto max-w-[1200px] border-b border-line px-6 pt-14 pb-16 max-sm:px-5 max-sm:pt-8 max-sm:pb-10">
      <h1 className="text-[clamp(32px,4vw,44px)] leading-tight font-black">キャリア</h1>
    </div>
    <CareerTimeline />
  </>
);

export default CareerPage;
