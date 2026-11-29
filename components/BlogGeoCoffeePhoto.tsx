export default function BlogGeoCoffeePhoto() {
  return (
    <figure id="geo-coffee-photo" className="not-prose my-8 scroll-mt-28">
      <img
        src="/media/insights/geo-coffee-machine.jpg"
        alt="카페 카운터에 놓인 에스프레소 머신과 커피 그라인더"
        width={1600}
        height={1088}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full rounded-xl"
      />
      <figcaption className="mt-3 text-xs leading-relaxed text-gray-500">
        커피머신 예시 사진 ·{' '}
        <a
          href="https://unsplash.com/photos/espresso-machine-and-grinder-in-cafe-RuJWgkv0Shg"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-gray-300"
        >
          Ali Aziz / Unsplash
        </a>
      </figcaption>
    </figure>
  )
}
