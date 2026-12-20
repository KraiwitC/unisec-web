import HomeCard from "./Card/HomeCard";
import Link from "next/link";

const HomeCardList = (props) => {
  const card = props.cards;
  const link = card.extlink ? card.extlink : ( card.slug ? `/${props.type}/` + card.slug : "/")

  if (card != null) {
    return (
      <div className="grid grid-cols-1">
        <Link href={link}>
          <div data-aos="fade-up">
            <HomeCard
              title={card.title}
              image={card.cover}
              author={card.author ? ("by " + card.author) : ""}
              description={card.description}
            />
          </div>
        </Link>
      </div>
    );
  } else {
    return (
      <div className="font-impact text-2xl h-96 flex flex-col justify-center items-center">
        Coming Soon
      </div>
    );
  }
};

export default HomeCardList;
