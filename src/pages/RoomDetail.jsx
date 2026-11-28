import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import Breadcrumb from "@/components/common/Breadcrumb";
import OfferSection from "@/components/sections/home/OfferSection";
import DetailLayout, {
  CheckList,
  DetailText,
  DetailThumb,
  DetailTitle,
  Highlights,
  PhotoGrid,
  PriceBox,
} from "@/components/sections/inner/DetailLayout";
import FaqSection from "@/components/ui/FaqSection";
import usePageMeta from "@/hooks/usePageMeta";
import { faqs } from "@/data/faqs";
import { findRoom } from "@/data/accommodation";
import { roomsSidebar } from "@/data/sidebars";

/** Accommodation page (villa, rooms, cottages, tent). */
export default function RoomDetail({ slug }) {
  const room = findRoom(slug);
  usePageMeta({ title: `${room.title} | Night Stay Resorts In Bangalore` });

  return (
    <>
      <Header variant="inner" />
      <Breadcrumb title={room.title} bg={room.banners} trail={[{ label: "Accommodation" }]} />
      <DetailLayout sidebar={roomsSidebar(room.path)}>
        <DetailThumb src={room.banners[0]} alt={room.title} />
        <DetailTitle>{room.heading}</DetailTitle>
        <DetailText paragraphs={room.paragraphs} />

        {room.highlights && (
          <>
            <DetailTitle variant="two">Package Highlights</DetailTitle>
            <Highlights items={room.highlights} />
          </>
        )}

        {room.why && (
          <>
            <DetailTitle variant="two">{room.whyTitle}</DetailTitle>
            <DetailText paragraphs={[room.whyIntro]} />
            <CheckList
              items={room.why.map((w) => (
                <span>
                  <strong>{w.title}:</strong> {w.text}
                </span>
              ))}
            />
          </>
        )}

        <PriceBox price={`Rs.${room.price.toLocaleString("en-IN")}/-`} details={[room.priceText, room.foodText].filter(Boolean)} />

        {room.bookingInfo && (
          <>
            <DetailTitle variant="two">{room.bookingInfoTitle}</DetailTitle>
            <CheckList items={room.bookingInfo} />
          </>
        )}

        <DetailTitle variant="two">{room.facilitiesTitle || room.nightTitle}</DetailTitle>
        {room.nightText && <DetailText paragraphs={[room.nightText]} />}
        <CheckList items={room.lines} />
        {room.closing && <DetailText paragraphs={room.closing} />}

        <DetailTitle variant="three">Gallery</DetailTitle>
        <PhotoGrid images={[...(room.extraImages || []), ...room.gallery]} />
        <FaqSection items={faqs[room.slug]} inline title={room.seoTitle} />
      </DetailLayout>
      <OfferSection
        amount={room.price}
        caption={`${room.title} – starting ${room.priceUnit.replace("/ ", "").toLowerCase()}`}
        title={
          <>
            plan your night stay <br /> at amegundi
          </>
        }
      />
      <Footer />
    </>
  );
}
