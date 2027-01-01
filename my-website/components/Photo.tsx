import Image, { type StaticImageData } from "next/image";
import VideoClip from "@/components/VideoClip";

type PhotoProps = {
  src: StaticImageData;
  video?: string; // a clip to loop in place of the photo
  alt: string; // describes the photo for people who can't see it
  caption?: string;
  shape: string; // width / height, such as "3 / 4"
  daisy: StaticImageData;
  daisyCorner?: "top left" | "bottom right";
  rabbit?: StaticImageData; // bottom right corner
};

const daisyCorners = {
  "top left": "-left-[0.85rem] -top-[1.25rem]",
  "bottom right": "-right-[0.85rem] -bottom-[0.85rem]",
};

// A photo or video clip with a daisy, and a caption and rabbit if you want them.
// If the photo is a different shape, its edges are trimmed to fit.
export default function Photo({
  src,
  video,
  alt,
  caption,
  shape,
  daisy,
  daisyCorner = "top left",
  rabbit,
}: PhotoProps) {
  const frame = "block w-full rounded border border-ink object-cover";

  return (
    <figure>
      <div className="relative">
        {video ? (
          <VideoClip
            src={video}
            poster={src.src}
            label={alt}
            shape={shape}
            className={frame}
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            sizes="25rem"
            style={{ aspectRatio: shape }}
            className={frame}
          />
        )}
        <Image
          src={daisy}
          alt=""
          sizes="6rem"
          className={`absolute w-[clamp(2.3rem,19%,2.85rem)] ${daisyCorners[daisyCorner]}`}
        />
        {rabbit && (
          <Image
            src={rabbit}
            alt=""
            sizes="8rem"
            className="absolute -bottom-[5%] -right-[8%] w-[min(27%,4.2rem)]"
          />
        )}
      </div>
      {caption && (
        <figcaption className="mt-0.5 text-[11px] leading-normal md:text-[max(0.6875rem,8px)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
