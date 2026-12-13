import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { specimens } from "./specimens";
import { offerCardStates, type OfferCardState } from "./types";
import { OfferCard } from "./OfferCard";

const offer = specimens.en.offer;

const meta = {
  title: "Marquee/Offer card",
  component: OfferCard,
  args: {
    category: offer.category,
    mediaLabel: offer.mediaLabel,
    title: offer.title,
    place: offer.place,
    distance: offer.distance,
    state: "default",
  },
} satisfies Meta<typeof OfferCard>;

export default meta;

type Story = StoryObj<typeof meta>;

function statusFor(state: OfferCardState) {
  if (state === "redeemed") return offer.redeemed;
  if (state === "membership-required") return offer.membership;
  return undefined;
}

export const Default: Story = {
  args: { onOpen: () => undefined },
};

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="story-grid">
      {offerCardStates.map((state) => (
        <OfferCard
          key={state}
          category={offer.category}
          mediaLabel={offer.mediaLabel}
          title={offer.title}
          place={offer.place}
          distance={offer.distance}
          state={state}
          statusLabel={statusFor(state)}
          loadingLabel={offer.loading}
          onOpen={state === "default" ? () => undefined : undefined}
        />
      ))}
    </div>
  ),
};

const modes = [
  { name: "Light", theme: "light" },
  { name: "Dark", theme: "dark" },
  { name: "Consumer", theme: "light", product: "consumer" },
  { name: "Premium", theme: "light", product: "premium" },
  { name: "Partner", theme: "light", product: "partner" },
  { name: "Consumer on a dark page", theme: "dark", product: "consumer" },
] as const;

export const Themes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="story-grid">
      {modes.map((mode) => (
        <section key={mode.name} className="story-swatch" data-theme={mode.theme} data-product-theme={"product" in mode ? mode.product : undefined}>
          <p className="type-caption">{mode.name}</p>
          <OfferCard
            category={offer.category}
            mediaLabel={offer.mediaLabel}
            title={offer.title}
            place={offer.place}
            distance={offer.distance}
          />
        </section>
      ))}
    </div>
  ),
};
