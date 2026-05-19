"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Shield, TrendingUp, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="mediumSizeLargeTitles"
        background="aurora"
        cardStyle="layered-gradient"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#features",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Vantage Social"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Master the Feed, Own the Market."
      description="Premium social media strategies that turn engagement into revenue. We manage your presence, so you can scale your empire."
      buttons={[
        {
          text: "Start Scaling",
          href: "#contact",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=y2exwf"
      imageAlt="modern agency background aurora"
      avatars={[
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ut47b8",
          alt: "professional headshot dark background",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=qj9deb",
          alt: "tech leader portrait",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=zxhsyl",
          alt: "marketing expert portrait",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=7iw5qc",
          alt: "startup founder portrait confident",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=plbkyc",
          alt: "senior consultant headshot",
        },
      ]}
      avatarText="Trusted by 500+ growth-focused brands"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Apex Design",
        "Growth Labs",
        "Zenith Tech",
        "Velocity Media",
        "Nova Marketing",
        "Titan Ventures",
        "Skyline Group",
      ]}
      title="Trusted by industry leaders"
      description="We partner with brands that define the future."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBorderGlow
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Zap,
          title: "Rapid Growth",
          description: "Accelerate follower count with data-driven audience acquisition strategies.",
        },
        {
          icon: Shield,
          title: "Reputation Mgmt",
          description: "Maintain a pristine brand image with proactive monitoring and engagement.",
        },
        {
          icon: TrendingUp,
          title: "Viral Strategy",
          description: "Content engineered to perform at scale across every platform.",
        },
      ]}
      title="Full-Stack Social Management"
      description="Our core services designed to drive exponential growth and brand authority."
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="Redefining Agency Excellence"
      description="We blend high-end creativity with uncompromising performance metrics. Your brand is our canvas, and scale is our objective."
      bulletPoints={[
        {
          title: "Premium Creative",
          description: "Studio-quality assets that stand out.",
        },
        {
          title: "Data Obsessed",
          description: "Every move is optimized by real-time analytics.",
        },
        {
          title: "Growth Partners",
          description: "We succeed only when you hit your KPIs.",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=shx98c"
      mediaAnimation="slide-up"
      imageAlt="creative agency workspace minimal"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "1.2M+",
          title: "Total Reach",
          items: [
            "Across all channels",
            "High engagement rate",
          ],
        },
        {
          id: "m2",
          value: "150%",
          title: "Growth Rate",
          items: [
            "Year over year avg",
            "Sustainable scaling",
          ],
        },
        {
          id: "m3",
          value: "45%",
          title: "Conversion",
          items: [
            "Campaign success",
            "ROI optimization",
          ],
        },
      ]}
      title="Performance at a Glance"
      description="Real results delivered for our premium clientele."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Jane Doe",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ut47b8",
        },
        {
          id: "2",
          name: "John Smith",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=qj9deb",
        },
        {
          id: "3",
          name: "Alex Rivier",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=zxhsyl",
        },
        {
          id: "4",
          name: "Sam Kade",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=7iw5qc",
        },
        {
          id: "5",
          name: "Chris B.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=plbkyc",
        },
      ]}
      cardTitle="Client Success Stories"
      cardTag="Testimonials"
      cardAnimation="slide-up"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "pro",
          name: "Growth Pro",
          price: "$5,000/mo",
          features: [
            "Content creation",
            "Platform management",
            "Monthly reporting",
          ],
          buttons: [
            {
              text: "Select Plan",
            },
          ],
        },
        {
          id: "elite",
          name: "Market Elite",
          price: "$12,000/mo",
          features: [
            "Full production",
            "Paid ad management",
            "Strategy consulting",
          ],
          buttons: [
            {
              text: "Select Plan",
            },
          ],
        },
        {
          id: "scale",
          name: "Enterprise Scale",
          price: "Custom",
          features: [
            "Unlimited access",
            "Dedicated team",
            "Global campaigns",
          ],
          buttons: [
            {
              text: "Contact Sales",
            },
          ],
        },
      ]}
      title="Agency Partnership Tiers"
      description="Choose the level of growth that fits your vision."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Let's Begin"
      title="Ready for your next stage of growth?"
      description="Send us your details and we'll reach out for a discovery session."
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ltt0gn"
      mediaAnimation="slide-up"
      imageAlt="digital corporate abstract background"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Agency",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Services",
              href: "#features",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Vantage Social"
      copyrightText="© 2025 | Vantage Social Agency"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
