import { computed, defineComponent } from 'vue';
import {
  ArticleLayout,
  SiteHeader,
  useFontScale,
} from '@phenomcanvas/ui-vue';
import stream from '../data/generated/stream.json';
import { CANVAS_HOME, CANVAS_INDEX, NOTES_HOME } from '../config.js';
import { HtmlProse, postsNav } from './shared.jsx';

export default defineComponent({
  name: 'StreamPage',
  setup() {
    const { scale, setScale } = useFontScale();
    return () => {
      return (
        <main
          id="main-content"
          class="reading-grain min-h-screen bg-paper pb-10 text-ink"
          style={{ '--reader-scale': scale.value }}
        >
          <SiteHeader
            back={CANVAS_HOME}
            backIndexHref={CANVAS_INDEX}
            scale={scale.value}
            onScaleChange={setScale}
          />
          <ArticleLayout
            title="短記"
            eyebrow="手記"
            eyebrowBack={NOTES_HOME}
            summary="一句話一則，說的當下就記下來。每則標的時刻是按下送出的那一刻，所以連跟伺服器收到的那幾秒差距都留著。不成篇，也不修飾。"
            meta={(
              <p class="mt-5 border-y border-line-soft py-3 text-token-xs leading-relaxed text-ink-faint">
                <span class="font-accent tabular-nums">{stream.count}</span> 則，最早一則在{' '}
                <span class="font-accent tabular-nums">{stream.dateRange.from.slice(0, 10)}</span>，
                最近一則在 <span class="font-accent tabular-nums">{stream.dateRange.to.slice(0, 10)}</span>。
              </p>
            )}
            tocLabel="月份"
            tocKey="notes-stream"
            tocLevels={[2]}
            nav={postsNav()}
          >
            {stream.months.map((month) => (
              <section key={month.id} class="mt-12 border-t border-line pt-8 first:mt-0 first:border-0 first:pt-0">
                <h2 id={month.id} class="font-display text-token-lg text-ink">{month.label}</h2>
                {month.days.map((day) => (
                  <div key={day.day}>
                    <div class="my-6 flex items-center gap-4">
                      <span class="h-px flex-1 bg-line-soft" />
                      <span class="whitespace-nowrap font-accent text-token-xs tabular-nums text-ink-faint">
                        {day.label}
                      </span>
                      <span class="h-px flex-1 bg-line-soft" />
                    </div>
                    {day.items.map((item) => <Entry key={item.id} item={item} />)}
                  </div>
                ))}
              </section>
            ))}
          </ArticleLayout>
        </main>
      );
    };
  },
});

function Entry({ item }) {
  return (
    <div id={item.id} class="flex scroll-mt-28 gap-4 py-2.5">
      <a
        href={`#${item.id}`}
        aria-label={`${item.time} 這一則的連結`}
        class="w-[5ch] shrink-0 whitespace-nowrap pt-[0.2em] font-accent text-token-xs tabular-nums text-ink-faint transition-colors duration-fast hover:text-accent"
      >
        {item.time}
      </a>
      <div class="min-w-0 flex-1">
        {item.html ? (
          <HtmlProse html={item.html} class="stream-md" />
        ) : item.paras.map((para, index) => (
          <p key={`${item.id}-${index}`} class="mt-2 whitespace-pre-line text-token-base leading-relaxed text-ink first:mt-0">
            {linkify(para)}
          </p>
        ))}
        {(item.images ?? []).map((image) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            loading="lazy"
            class="mt-3 max-w-full rounded-token-sm"
          />
        ))}
      </div>
    </div>
  );
}

const URL_RE = /(https?:\/\/[^\s，。、）)]+)/g;
function linkify(text) {
  return text.split(URL_RE).map((part, index) => (index % 2 === 1 ? (
    <a
      key={`${part}-${index}`}
      href={part}
      target="_blank"
      rel="noreferrer"
      class="text-accent underline decoration-line underline-offset-2"
    >
      {part}
    </a>
  ) : <span key={`${index}-${part}`}>{part}</span>));
}
