import { useState, useEffect } from "react";
import Card from "../components/Card/Card";
import Link from "next/link";
import sortByTimestamp from "../utils/sortByTimestamp";

const getResponsiveInitialCount = () => {
  if (window.innerWidth >= 1280) return 6;
  if (window.innerWidth >= 768) return 4;
  return 2;
};

const CardList = (props) => {
  const cards = sortByTimestamp(props.cards) ?? [];
  const [visibleCardsCount, setVisibleCardsCount] = useState(6);

  useEffect(() => {
    if (!props.showMore) return;

    const handleResize = () => setVisibleCardsCount(getResponsiveInitialCount());
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [props.showMore]);

  const cardsToShow = props.showMore ? cards.slice(0, visibleCardsCount) : cards;

  if (cards.length != 0) {
    return (
      <>
        <div className="lg:my-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-8 lg:gap-12 p-8">
          {cardsToShow.map((card, i) => (
            <Link href={`/${props.type}/` + card.slug.current} key={i}>
              <div data-aos="fade-up">
                <Card
                  title={card.title}
                  image={card.cover}
                  author={card.author ?? "UNISEC Thailand"}
                  description={card.description}
                />
              </div>
            </Link>
          ))}
        </div>
        {props.showMore && cards.length > visibleCardsCount && (
          <div className="mb-8 mt-4 text-center">
            <button type="button" className="cursor-pointer hover:underline" onClick={() => setVisibleCardsCount((count) => count + getResponsiveInitialCount())}>
              Show More
            </button>
          </div>
        )}
      </>
    );
  } else {
    return (
      <div className="font-impact text-2xl h-96 flex flex-col justify-center items-center">
        Coming Soon
      </div>
    );
  }
};

export default CardList;
