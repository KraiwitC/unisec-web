import HomeCardList from "../HomeCardList";
import Link from "next/link";

const Activity = ({ activity }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <HomeCardList cards={activity} type="activity" />
      <div className="mt-8 md:mt-12 text-center hover:underline">
        <Link href="/activity">See all</Link>
      </div>
    </div>
  );
};

export default Activity;
