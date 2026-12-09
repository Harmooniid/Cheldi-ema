import useCustom from "./Hooks"
import {useEffect} from "react"
import {
  DateSection,
  HeroSection,
  QuotesSection,
  TurutMengundangSection,
  GallerySection,
  CommentSection,
  ThanksSection,
  WeddingGift,
  GreetingSection,
  CountdownSection,
} from "./sections"
import {AlertCopy, FloatingMusic} from "./components"

const App = () => {
  const {data, method} = useCustom()

  useEffect(() => {
    method.getAllComment()
  }, [])

  if (data.isValid) {
    return (
      <div
        className={`max-w-md mx-auto flex flex-col  ${
          data.isScrolled  && "overflow-y-scroll"
        } h-screen h-[100dvh] overflow-hidden`}
        onScroll={(e) => method.onScroll(e)}
        ref={data.containerRef}
      >
        <FloatingMusic
          audioRef={data.audioRef}
          onPlay={method.onPLay}
          buttonPLay={data.buttonPlay}
          isPlayed={data.isPlayed}
        />
        <HeroSection
          name={data.guestName}
          openInvitation={method.openInvitation}
        />
        <GreetingSection />
        <CountdownSection timeLeft={data.timeLeft} />
        <DateSection />
        <QuotesSection
          arabic="يٰٓاَيُّهَا النَّاسُ اتَّقُوْا رَبَّكُمُ الَّذِيْ خَلَقَكُمْ مِّنْ نَّفْسٍ وَّاحِدَةٍ وَّخَلَقَ مِنْهَا زَوْجَهَا وَبَثَّ مِنْهُمَا رِجَالًا كَثِيْرًا وَّنِسَاۤءً ۚ وَاتَّقُوا اللّٰهَ الَّذِيْ تَسَاۤءَلُوْنَ بِهٖ وَالْاَرْحَامَ ۗ اِنَّ اللّٰهَ كَانَ عَلَيْكُمْ رَقِيْبًا"
          content={`Artinya: "Wahai manusia! Bertakwalah kepada Tuhanmu yang telah menciptakan kamu dari jiwa yang satu (Adam), dan daripadanya Allah menciptakan pasangannya (Hawa); dan daripada keduanya Allah memperkembangbiakkan laki-laki dan perempuan yang banyak. Bertakwalah kepada Allah yang dengan nama-Nya kamu saling meminta, dan (peliharalah) hubungan kekeluargaan. Sesungguhnya Allah selalu menjaga dan mengawasimu."`}
          source="QS. An-Nisa: 1"
        />
        <TurutMengundangSection />
        <QuotesSection content="Pernikahan yang bahagia adalah menyatunya dua insan yang bersedia saling mengerti, memahami, dan saling memaafkan." />
        <GallerySection />
        <CommentSection
          commentName={data.commentName}
          commentText={data.commentText}
          setCommentName={method.setCommentName}
          postComment={method.postComment}
          setCommentText={method.setCommentText}
          commentList={data.commentList}
          isLoading={data.isLoadingPost}
        />
        <WeddingGift copyText={method.copyText} />
        <QuotesSection content="Seorang suami seharusnya bisa tampil di hadapan istrinya layaknya seorang bocah. Akan tetapi ketika sang istri membutuhkannya, maka ia harus tampil layaknya seorang lelaki perkasa. – Umar bin Khattab." />
        <ThanksSection />
        <AlertCopy show={data.show} />
      </div>
    )
  }

  return <div className="flex flex-col justify-center items-center text-3xl font-bold h-screen w-full">
    404
    <span className="text-sm">page not found</span>
    </div>
}

export default App
