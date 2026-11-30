import Link from 'next/link';
import SiteNav from '../../components/SiteNav';

const PAGE_TITLE = 'Your Hosts';
const PAGE_DESCRIPTION =
  'Meet Koren and Jess, the hosts of the Lakeview A-Frame in Grand Lake, Colorado, near Rocky Mountain National Park. Book your stay directly with us.';

const STORY_VIDEO_ID = 'YXNjUOsPe78';

export const metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'Your Hosts | Lakeview A-Frame, Grand Lake, CO',
    description: PAGE_DESCRIPTION,
    url: '/about',
    siteName: 'Lakeview A-Frame',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/photos/hero-1.jpg',
        width: 1448,
        height: 965,
        alt: 'Lakeview A-Frame cabin in Grand Lake, Colorado',
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <main className="container">
      <style>{`
        .about-body { max-width: 640px; }
        .about-body p { line-height: 1.65; margin-bottom: 18px; }
        .about-photo {
          width: 200px; height: 200px; object-fit: cover;
          border-radius: 50%; display: block; margin: 26px 0 30px;
        }
        .about-cta {
          display: inline-block; background: #2f4f3e; color: #fff;
          padding: 12px 22px; border-radius: 8px;
          text-decoration: none; font-size: 15px; font-weight: 500;
        }
        .about-cta:hover { opacity: .9; }
        .story-section { margin-top: 40px; }
        .story-section { scroll-margin-top: 80px; }
        .story-section h2 { margin-bottom: 14px; }
        .story-eyebrow {
          font-size: 13px; letter-spacing: .08em; text-transform: uppercase;
          opacity: .7; margin-bottom: 6px !important;
        }
        .story-video {
          position: relative; width: 100%; max-width: 360px;
          aspect-ratio: 9 / 16; margin: 20px 0 10px;
          border-radius: 12px; overflow: hidden; background: #000;
        }
        .story-video iframe {
          position: absolute; inset: 0; width: 100%; height: 100%; border: 0;
        }
        @media (max-width: 767px) {
          .about-photo { width: 150px; height: 150px; margin: 20px 0 24px; }
          .story-section { margin-top: 30px; }
        }
      `}</style>

      <SiteNav />

      <h1 style={{ marginTop: 26 }}>About us</h1>
      <p className="subtitle">Koren &amp; Jess · Your hosts</p>

      <div className="about-body">
        <img className="about-photo" src="/photos/hosts.jpg" alt="Koren, Jess and family at the cabin" />

        <p>
          We moved to Colorado in 2018 and over the years we explored every corner of this
          beautiful state. No matter where our adventures took us, we always found ourselves
          returning to this special area. The charm of Rocky Mountain National Park, Winter Park
          Ski Resort, Grand Lake, and the incredible wildlife and natural beauty continually
          drew us back.
        </p>

        <p>
          Along the way, we developed a passion for real estate and helping others find places
          where they can create lasting memories with the people they love. In 2025, we finally
          purchased a home of our own here, with hopes of one day retiring in the place we&apos;ve
          grown to love so deeply.
        </p>

        <p>
          Please make yourself at home and enjoy your stay. Thank you for choosing to stay with
          us. We truly appreciate it and hope to welcome you back again soon. And if you have
          questions about owning a mountain home or vacation property of your own, we&apos;d be
          happy to help however we can.
        </p>

        <section id="our-story" className="story-section" aria-labelledby="story-heading">
          <p className="story-eyebrow">The Story Behind The Lakeview A-Frame</p>
          <h2 id="story-heading">From a Vision to a Mountain Retreat</h2>
          <p><strong>Every great getaway has a story.</strong></p>
          <p>
            When we purchased our A-frame in Grand Lake, we had a vision: to create a mountain
            retreat where families, friends, and loved ones could slow down, reconnect, and make
            lasting memories.
          </p>
          <p>
            After months of renovations, unexpected challenges, and countless design decisions,
            The Lakeview A-Frame came to life. Every detail was thoughtfully designed to create a
            place we would genuinely love to stay in ourselves.
          </p>
          <p>
            Take a look at the journey behind our little mountain getaway. We can&apos;t wait for
            you to make memories of your own here.
          </p>
          <div className="story-video">
            <iframe
              src={`https://www.youtube.com/embed/${STORY_VIDEO_ID}?rel=0&playsinline=1`}
              title="The Story Behind The Lakeview A-Frame"
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>

        <p style={{ marginTop: 30, marginBottom: 50 }}>
          <Link href="/#contact" className="about-cta">Book Your Stay</Link>
        </p>
      </div>
    </main>
  );
}
