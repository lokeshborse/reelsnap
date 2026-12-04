export type ToolPageId =
  | 'home'
  | 'video'
  | 'reels'
  | 'story'
  | 'photos'
  | 'highlights';

export type GuideStepConfig = {
  number: '01' | '02' | '03';
  title: string;
  description: string;
  visualCaption: string;
  imageBaseName: 'step-1' | 'step-2' | 'step-3';
};

export type FeatureCardConfig = {
  title: string;
  meta: string;
  description: string;
};

export type FaqItemConfig = {
  question: string;
  answer: string;
};

export type ToolPageConfig = {
  id: ToolPageId;
  slug: string;
  shortLabel: string;
  toolTitle: string;
  cardSummary: string;
  imageFolder: ToolPageId;
  seo: {
    title: string;
    description: string;
    keywords: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    inputPlaceholder: string;
    supportedNote: string;
  };
  guide: {
    sectionTitle: string;
    sectionSubtitle: string;
    steps: [GuideStepConfig, GuideStepConfig, GuideStepConfig];
  };
  features: {
    sectionTitle: string;
    sectionSubtitle: string;
    cards: [FeatureCardConfig, FeatureCardConfig, FeatureCardConfig, FeatureCardConfig];
  };
  faq: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: FaqItemConfig[];
  };
};

export const TOOL_PAGES: Record<ToolPageId, ToolPageConfig> = {
  home: {
    id: 'home',
    slug: '/',
    shortLabel: 'All Tools',
    toolTitle: 'All-in-One Instagram Downloader',
    cardSummary: 'Universal downloader for any public Instagram Video, Reel, Story, Photo, or Highlight link.',
    imageFolder: 'home',
    seo: {
      title: 'ReelSnap – Free Instagram Video, Reels, Story, Photo Downloader',
      description:
        'Download Instagram videos, Reels, Stories, Photos, and Highlights in original HD MP4 and JPG for free without login or watermark.',
      keywords:
        'instagram downloader, instagram video downloader, instagram reels downloader, instagram story downloader, instagram photo downloader, instagram highlights downloader, free hd ig saver',
    },
    hero: {
      headline: 'Download Instagram media in original HD',
      subheadline:
        'Paste any public Instagram Video, Reel, Story, Photo, or Highlight link below. Every page on ReelSnap automatically detects and saves whatever link you paste.',
      inputPlaceholder: 'Paste any Instagram Video, Reel, Story, Photo, or Highlight link...',
      supportedNote: 'Universal engine · Supports Videos, Reels, Stories, Photos & Highlights · 100% Free',
    },
    guide: {
      sectionTitle: 'How to download Instagram media with ReelSnap',
      sectionSubtitle:
        'Works instantly inside Chrome, Safari, Firefox, and Edge on Android, iPhone, Windows, and macOS with zero apps installed.',
      steps: [
        {
          number: '01',
          title: 'Copy any Instagram link',
          description:
            'Open Instagram, tap the Share or three-dot menu on any public Video, Reel, Story, Photo, or Highlight, and choose Copy Link.',
          visualCaption: 'Share → Copy Link',
          imageBaseName: 'step-1',
        },
        {
          number: '02',
          title: 'Paste the URL into ReelSnap',
          description:
            'Paste the link into the input box above (or tap the Paste button). ReelSnap automatically detects whether it is a video, Reel, photo, or carousel.',
          visualCaption: 'Auto-Detect Any Link',
          imageBaseName: 'step-2',
        },
        {
          number: '03',
          title: 'Save directly in original HD quality',
          description:
            'Preview every detected file and click Download to save original MP4 videos with audio or crisp full-resolution JPG photos directly to your device.',
          visualCaption: 'Instant HD Save',
          imageBaseName: 'step-3',
        },
      ],
    },
    features: {
      sectionTitle: 'One fast downloader built for every Instagram format',
      sectionSubtitle: 'Dedicated tools for each format, backed by one universal extraction engine.',
      cards: [
        {
          title: 'Reels & Videos in Full HD MP4',
          meta: 'MP4 · Original audio included',
          description:
            'Download vertical Reels, feed videos, and IGTV clips in original 1080p resolution with crystal-clear audio and zero watermarks.',
        },
        {
          title: 'Original Photos & Carousels',
          meta: 'JPG · Full uncompressed resolution',
          description:
            'Extract single feed photos and multi-slide carousels directly from source servers.',
        },
        {
          title: 'Stories & Highlights',
          meta: 'Universal URL support',
          description:
            'Paste links from Instagram Stories or Story Highlights on any page and download immediately.',
        },
        {
          title: 'Fast, Private & 34 Country Languages',
          meta: 'No login · Zero tracking',
          description:
            'No Instagram password required, fast edge-cached extraction, and instant switching across 34 country languages worldwide.',
        },
      ],
    },
    faq: {
      sectionTitle: 'Frequently asked questions',
      sectionSubtitle: 'Everything you need to know about downloading Instagram content safely.',
      items: [
        {
          question: 'Can I paste any type of link on any ReelSnap page?',
          answer:
            'Yes. Even if you open the Video Downloader page and paste a Photo link—or paste a Reel link on the Photo page—ReelSnap automatically detects the media type and downloads it immediately.',
        },
        {
          question: 'Is ReelSnap free with unlimited downloads?',
          answer:
            'Yes. ReelSnap is 100% free with unlimited downloads, no registration, no Instagram login, and no software installation required.',
        },
        {
          question: 'Does ReelSnap add watermarks or reduce video quality?',
          answer:
            'Never. Every video and image is delivered directly in its original HD resolution (MP4 with audio for videos, full-resolution JPG for photos) without any watermark.',
        },
        {
          question: 'Where are downloaded files saved on Android, iPhone, and PC?',
          answer:
            'On Android and Windows/Mac desktops, files save to your Downloads folder and appear in your Gallery. On iPhone Safari, tap Download and open the Files app under Downloads to save to Photos.',
        },
        {
          question: 'Can I download content from private Instagram accounts?',
          answer:
            'No. To respect privacy and platform policies, ReelSnap only processes publicly accessible Instagram links.',
        },
      ],
    },
  },

  video: {
    id: 'video',
    slug: '/instagram-video-downloader',
    shortLabel: 'Video',
    toolTitle: 'Instagram Video Downloader',
    cardSummary: 'Save Instagram feed videos, IGTV clips, and video carousels in crisp HD MP4 format with audio.',
    imageFolder: 'video',
    seo: {
      title: 'Instagram Video Downloader – Download IG Videos in HD MP4 Free | ReelSnap',
      description:
        'Free Instagram Video Downloader to save public IG feed videos, IGTV, and video posts in original 1080p HD MP4 with sound. Fast online tool, no login or watermark.',
      keywords:
        'instagram video downloader, download instagram video, save instagram video hd, ig video download mp4, instagram video saver online, free instagram video downloader, igtv downloader hd, download ig videos without watermark',
    },
    hero: {
      headline: 'Instagram Video Downloader in Original HD MP4',
      subheadline:
        'Save any public Instagram feed video, IGTV clip, or multi-video post in full HD MP4 with synchronized audio. Paste any photo, Reel, or Story link too—it works universally.',
      inputPlaceholder: 'Paste Instagram video URL (e.g. instagram.com/p/... or /tv/...)...',
      supportedNote: 'HD 1080p MP4 with original sound · Also works if you paste Photos, Reels, Stories or Highlights',
    },
    guide: {
      sectionTitle: 'How to download Instagram videos online in 3 steps',
      sectionSubtitle:
        'Download full-length Instagram feed videos and IGTV posts directly to your gallery on Android, iOS, or desktop.',
      steps: [
        {
          number: '01',
          title: 'Copy the Instagram video link',
          description:
            'Open the Instagram app or website, navigate to the public video post you want to save, tap the Share icon (or three dots), and select Copy Link.',
          visualCaption: 'Step 1 · Copy Video URL',
          imageBaseName: 'step-1',
        },
        {
          number: '02',
          title: 'Paste the video URL into ReelSnap',
          description:
            'Paste your copied Instagram video link into the search box above. ReelSnap immediately fetches the highest-resolution MP4 stream available.',
          visualCaption: 'Step 2 · Paste & Fetch MP4',
          imageBaseName: 'step-2',
        },
        {
          number: '03',
          title: 'Download HD MP4 video to your device',
          description:
            'Preview the video right in your browser and tap Download Video to save the clean MP4 file with full audio directly to your phone or computer.',
          visualCaption: 'Step 3 · Save HD Video',
          imageBaseName: 'step-3',
        },
      ],
    },
    features: {
      sectionTitle: 'Why choose ReelSnap for Instagram video downloads',
      sectionSubtitle: 'Fast server-side extraction built for full-resolution MP4 video quality.',
      cards: [
        {
          title: 'True 1080p HD MP4 Output',
          meta: 'MP4 · Zero re-encoding loss',
          description:
            'We stream the original H.264/MP4 video file directly from Instagram CDN servers so frame rate, sharpness, and audio stay untouched.',
        },
        {
          title: 'Feed Videos, IGTV & Video Carousels',
          meta: '/p/ · /tv/ · Multi-clip posts',
          description:
            'Whether a post contains one clip or a mixed carousel of videos and photos, every video item is listed individually with a one-tap download button.',
        },
        {
          title: 'Works on Any Link You Paste',
          meta: 'Universal fallback engine',
          description:
            'Accidentally pasted a Photo or Reel link on the Video page? ReelSnap still detects and downloads it right away.',
        },
        {
          title: 'No App Install or Account Login',
          meta: '100% browser-based · Free',
          description:
            'Save unlimited Instagram videos directly in Chrome or Safari without sharing your Instagram password or installing risky third-party apps.',
        },
      ],
    },
    faq: {
      sectionTitle: 'Instagram Video Downloader FAQ',
      sectionSubtitle: 'Common questions about saving Instagram videos in MP4 format.',
      items: [
        {
          question: 'How do I download Instagram videos with sound?',
          answer:
            'Simply copy the public Instagram video link, paste it into ReelSnap above, and click Download Video. The saved MP4 file automatically includes the original audio track.',
        },
        {
          question: 'What happens if I paste a photo or Reel link on the Video Downloader page?',
          answer:
            'ReelSnap automatically detects the link type and downloads the photo, Reel, Story, or Highlight media without forcing you to switch pages.',
        },
        {
          question: 'Does this work for long IGTV and feed videos?',
          answer:
            'Yes. ReelSnap supports standard square, landscape, portrait feed videos as well as longer /tv/ videos up to 120 MB in MP4 format.',
        },
        {
          question: 'Can I download Instagram videos on iPhone (iOS)?',
          answer:
            'Yes. Open ReelSnap in Safari on your iPhone, paste the link, and tap Download Video. Your MP4 saves to the Files app Downloads folder where you can tap Share → Save Video to move it to Photos.',
        },
        {
          question: 'Is there any daily limit on Instagram video downloads?',
          answer:
            'No. You can download as many public Instagram videos as you want completely free of charge.',
        },
      ],
    },
  },

  reels: {
    id: 'reels',
    slug: '/instagram-reels-downloader',
    shortLabel: 'Reels',
    toolTitle: 'Instagram Reels Downloader',
    cardSummary: 'Download Instagram Reels videos in 1080p Full HD MP4 with original audio and zero watermarks.',
    imageFolder: 'reels',
    seo: {
      title: 'Instagram Reels Downloader – Download Reels HD MP4 No Watermark | ReelSnap',
      description:
        'Download Instagram Reels videos in Full HD 1080p MP4 with original audio and no watermark. Fast, free online IG Reels saver for Android, iPhone, and PC.',
      keywords:
        'instagram reels downloader, download instagram reels, reels video download hd, ig reels downloader no watermark, save instagram reels with audio, free reels downloader online, instagram reel mp4 download',
    },
    hero: {
      headline: 'Instagram Reels Downloader Without Watermark',
      subheadline:
        'Save trending Instagram Reels in original Full HD 1080p MP4 with crystal-clear audio. Fast one-click saving on mobile and desktop—and any other Instagram link works here too.',
      inputPlaceholder: 'Paste Instagram Reel link (e.g. instagram.com/reel/...)...',
      supportedNote: 'Full HD 1080p Reels MP4 · Original Audio · No Watermark · Accepts any Instagram link',
    },
    guide: {
      sectionTitle: 'How to download Instagram Reels with audio',
      sectionSubtitle: 'Follow three quick steps to save any public Reel cleanly to your phone gallery or computer.',
      steps: [
        {
          number: '01',
          title: 'Copy the Instagram Reel link',
          description:
            'Open the Reel in Instagram, tap the paper-plane Share button (or three-dot menu at the bottom right), and tap Copy Link.',
          visualCaption: 'Step 1 · Copy Reel Link',
          imageBaseName: 'step-1',
        },
        {
          number: '02',
          title: 'Paste the Reel URL into ReelSnap',
          description:
            'Tap Paste in the box above or press Ctrl+V. ReelSnap instantly locates the high-definition vertical MP4 stream and thumbnail.',
          visualCaption: 'Step 2 · Instant Reel Fetch',
          imageBaseName: 'step-2',
        },
        {
          number: '03',
          title: 'Download Reel in HD MP4 with sound',
          description:
            'Tap Download Video to save the full-resolution Instagram Reel MP4 with synced music and voice directly to your device.',
          visualCaption: 'Step 3 · Save Clean MP4',
          imageBaseName: 'step-3',
        },
      ],
    },
    features: {
      sectionTitle: 'Engineered for crisp, watermark-free Instagram Reels',
      sectionSubtitle: 'Direct CDN delivery preserves original vertical clarity and audio sync.',
      cards: [
        {
          title: 'Zero Watermark & Zero Username Overlay',
          meta: 'Clean 9:16 vertical MP4',
          description:
            'Unlike Instagram’s built-in download button, ReelSnap saves the clean original Reel video without floating watermarks or end-card logos.',
        },
        {
          title: 'Full Original Audio Track Included',
          meta: 'AAC Audio · Synchronized',
          description:
            'Every downloaded Reel retains its original music, voiceover, and sound effects so your saved video plays seamlessly offline.',
        },
        {
          title: 'Fast Mobile & Desktop Experience',
          meta: 'Android · iPhone · Windows · Mac',
          description:
            'Lightweight pages load in milliseconds on 4G/5G connections, letting you copy, paste, and save Reels in seconds.',
        },
        {
          title: 'Universal Link Compatibility',
          meta: 'Reels · Share links · Any IG URL',
          description:
            'Supports /reel/, /reels/, /share/reel/ short links, plus any photo, story, or highlight URL pasted into the same box.',
        },
      ],
    },
    faq: {
      sectionTitle: 'Instagram Reels Downloader FAQ',
      sectionSubtitle: 'Answers to top questions about saving Instagram Reels online.',
      items: [
        {
          question: 'Will my downloaded Instagram Reel have a watermark?',
          answer:
            'No. ReelSnap retrieves the original MP4 video stream directly without adding any watermark, handle overlay, or ReelSnap branding.',
        },
        {
          question: 'Are Instagram /share/reel/... links supported?',
          answer:
            'Yes. ReelSnap automatically resolves modern Instagram mobile share URLs (/share/reel/...) and extracts the original HD Reel video.',
        },
        {
          question: 'Does the downloaded Reel keep its background music and audio?',
          answer:
            'Yes, all downloaded Reels include their original embedded audio track in MP4 format.',
        },
        {
          question: 'Can I paste a normal Instagram photo or video link on the Reels page?',
          answer:
            'Yes! Every ReelSnap page uses our universal downloader, so pasting a Photo, Carousel, Video, Story, or Highlight link here works instantly.',
        },
        {
          question: 'Do I need to log in to Instagram to download Reels?',
          answer:
            'No login is ever needed. Simply paste any public Reel URL and download anonymously.',
        },
      ],
    },
  },

  story: {
    id: 'story',
    slug: '/instagram-story-downloader',
    shortLabel: 'Story',
    toolTitle: 'Instagram Story Downloader',
    cardSummary: 'Save public Instagram Stories (photos & videos) anonymously in HD quality before they expire.',
    imageFolder: 'story',
    seo: {
      title: 'Instagram Story Downloader – Save IG Stories HD Anonymously | ReelSnap',
      description:
        'Download public Instagram Stories in original HD MP4 and JPG anonymously without logging in. Save IG Story videos and photos fast on Android, iPhone, and PC.',
      keywords:
        'instagram story downloader, download instagram story, ig story saver hd, anonymous instagram story viewer download, save ig stories without login, instagram story video download, free story downloader',
    },
    hero: {
      headline: 'Instagram Story Downloader – Fast & Anonymous',
      subheadline:
        'Save public Instagram Story photos and videos before they vanish after 24 hours. Paste any Story URL, Reel, Video, Photo, or Highlight link for instant extraction.',
      inputPlaceholder: 'Paste Instagram Story link (e.g. instagram.com/stories/username/...)...',
      supportedNote: 'Public Story Photos & Videos · 100% Anonymous · Works with all Instagram links',
    },
    guide: {
      sectionTitle: 'How to download Instagram Stories anonymously',
      sectionSubtitle: 'Save public Story clips and photos without leaving a viewer trace or logging in.',
      steps: [
        {
          number: '01',
          title: 'Copy the Instagram Story link',
          description:
            'Open the public Instagram Story you want to save, tap the Share icon or three-dot menu at the top right, and choose Copy Link.',
          visualCaption: 'Step 1 · Copy Story Link',
          imageBaseName: 'step-1',
        },
        {
          number: '02',
          title: 'Paste the Story URL above',
          description:
            'Paste the copied Story link into ReelSnap’s universal downloader box and click Download to fetch the available public Story media.',
          visualCaption: 'Step 2 · Paste Story URL',
          imageBaseName: 'step-2',
        },
        {
          number: '03',
          title: 'Save the Story photo or video in HD',
          description:
            'Preview the Story and tap Download Video (MP4) or Download Photo (JPG) to keep a permanent HD copy on your device.',
          visualCaption: 'Step 3 · Download HD Story',
          imageBaseName: 'step-3',
        },
      ],
    },
    features: {
      sectionTitle: 'Save public Instagram Stories cleanly before they disappear',
      sectionSubtitle: 'Built for privacy, speed, and original mobile vertical resolution.',
      cards: [
        {
          title: '100% Anonymous Story Saving',
          meta: 'No account login required',
          description:
            'Because ReelSnap never asks you to sign in to Instagram, your username is never recorded in the creator’s Story viewer list.',
        },
        {
          title: 'Both Story Videos & Story Photos',
          meta: 'MP4 with audio · High-res JPG',
          description:
            'Automatically detects whether a public Story slide is a 9:16 video clip or a crisp still photo and saves it in native quality.',
        },
        {
          title: 'Works Across All Devices',
          meta: 'Chrome · Safari · Edge · Firefox',
          description:
            'Download directly from your mobile browser or desktop without installing extensions or suspicious APK files.',
        },
        {
          title: 'Universal Multi-Format Engine',
          meta: 'Stories · Reels · Posts',
          description:
            'Paste a Reel, Photo, Video, or Highlight link right here and ReelSnap downloads it seamlessly.',
        },
      ],
    },
    faq: {
      sectionTitle: 'Instagram Story Downloader FAQ',
      sectionSubtitle: 'Helpful details about downloading public Instagram Stories.',
      items: [
        {
          question: 'Will the account owner know I downloaded their Story?',
          answer:
            'No. ReelSnap does not require your Instagram login, so your personal account never appears in the Story views list.',
        },
        {
          question: 'Can I download Stories from a private Instagram account?',
          answer:
            'No. Instagram restricts private account Stories and some logged-out Story endpoints to signed-in followers. ReelSnap only accesses publicly accessible links.',
        },
        {
          question: 'Can I save a Story after 24 hours?',
          answer:
            'Regular Instagram Stories expire after 24 hours unless the creator adds them to their profile Highlights. If saved to Highlights, paste the Highlight link instead.',
        },
        {
          question: 'What if I paste a Reel or Photo URL on the Story Downloader page?',
          answer:
            'It works immediately! Every page on ReelSnap extracts any valid public Instagram URL automatically.',
        },
        {
          question: 'What file formats are Stories saved in?',
          answer:
            'Video Stories are downloaded as HD MP4 files with audio, and photo Stories are saved as original JPG images.',
        },
      ],
    },
  },

  photos: {
    id: 'photos',
    slug: '/instagram-photo-downloader',
    shortLabel: 'Photos',
    toolTitle: 'Instagram Photo Downloader',
    cardSummary: 'Download full-resolution Instagram post photos and multi-slide photo carousels in original JPG quality.',
    imageFolder: 'photos',
    seo: {
      title: 'Instagram Photo Downloader – Download IG Photos & Carousels HD JPG | ReelSnap',
      description:
        'Free Instagram Photo Downloader to save single IG images and multi-photo carousel posts in original full-resolution JPG quality. No cropping, no blur, no login.',
      keywords:
        'instagram photo downloader, download instagram photos, instagram image downloader hd, ig photo saver jpg, instagram carousel downloader, save instagram pictures full size, download multiple instagram photos',
    },
    hero: {
      headline: 'Instagram Photo & Carousel Downloader in Full HD',
      subheadline:
        'Stop taking blurry screenshots. Save original full-resolution JPG images from any single Instagram photo post or multi-slide carousel—and paste any Video, Reel, or Story link too.',
      inputPlaceholder: 'Paste Instagram photo or carousel URL (e.g. instagram.com/p/...)...',
      supportedNote: 'Original Full-Res JPG · Multi-Slide Carousels · Batch Download All · Accepts any IG URL',
    },
    guide: {
      sectionTitle: 'How to download Instagram photos in original quality',
      sectionSubtitle: 'Extract uncompressed JPG images from single posts and multi-photo carousels in seconds.',
      steps: [
        {
          number: '01',
          title: 'Copy the Instagram photo post link',
          description:
            'Open the photo or carousel post on Instagram, tap the Share or three-dot menu above the image, and tap Copy Link.',
          visualCaption: 'Step 1 · Copy Photo Link',
          imageBaseName: 'step-1',
        },
        {
          number: '02',
          title: 'Paste the link into ReelSnap',
          description:
            'Paste the URL into the input bar above. For carousel posts, ReelSnap automatically lists every single slide at maximum available resolution.',
          visualCaption: 'Step 2 · Extract All Slides',
          imageBaseName: 'step-2',
        },
        {
          number: '03',
          title: 'Save single photos or Download All',
          description:
            'Click Download Photo under any slide—or hit Download All to save an entire carousel collection directly to your device.',
          visualCaption: 'Step 3 · Save Original JPG',
          imageBaseName: 'step-3',
        },
      ],
    },
    features: {
      sectionTitle: 'Full-resolution Instagram image saving without screenshots',
      sectionSubtitle: 'Preserve original aspect ratios, sharp details, and clean JPG files.',
      cards: [
        {
          title: 'Maximum Original JPG Resolution',
          meta: 'Portrait · Square · Landscape',
          description:
            'ReelSnap inspects Instagram’s full candidate image list and selects the largest uncropped source JPG—never low-res thumbnails.',
        },
        {
          title: 'Multi-Slide Carousel Batch Saver',
          meta: 'Up to 20 slides · One-click Download All',
          description:
            'Paste one carousel link to view all slides side by side, letting you save individual photos or download the entire gallery together.',
        },
        {
          title: 'Mixed Photo & Video Carousel Support',
          meta: 'JPG + MP4 detected automatically',
          description:
            'If a carousel mixes both photos and videos—or if you paste a Reel here—ReelSnap saves both JPG images and MP4 clips seamlessly.',
        },
        {
          title: 'Clean, Fast & Privacy-Friendly',
          meta: 'No login · Zero stored images',
          description:
            'Files stream directly from CDN to your browser without keeping copies on our servers or asking for your Instagram credentials.',
        },
      ],
    },
    faq: {
      sectionTitle: 'Instagram Photo Downloader FAQ',
      sectionSubtitle: 'Everything about saving crisp Instagram pictures and carousels.',
      items: [
        {
          question: 'Why download with ReelSnap instead of taking a screenshot?',
          answer:
            'Screenshots lower image sharpness, include UI bars, and require manual cropping. ReelSnap downloads the exact original high-resolution JPG uploaded to Instagram.',
        },
        {
          question: 'Can I download all photos from an Instagram carousel post at once?',
          answer:
            'Yes. When you paste a carousel link, ReelSnap displays every slide and provides a Download All button along with individual buttons for each photo.',
        },
        {
          question: 'What happens if I paste a video or Reel link on the Photo Downloader page?',
          answer:
            'ReelSnap automatically recognizes the video or Reel and lets you download the HD MP4 immediately—every page supports every media type.',
        },
        {
          question: 'Does this support portrait (4:5), square (1:1), and landscape photos?',
          answer:
            'Yes. ReelSnap preserves the photo’s original aspect ratio and resolution without cropping.',
        },
      ],
    },
  },

  highlights: {
    id: 'highlights',
    slug: '/instagram-highlights-downloader',
    shortLabel: 'Highlights',
    toolTitle: 'Instagram Highlights Downloader',
    cardSummary: 'Save Instagram Story Highlights (videos and photos) in original HD MP4 and JPG without login.',
    imageFolder: 'highlights',
    seo: {
      title: 'Instagram Highlights Downloader – Save IG Story Highlights HD | ReelSnap',
      description:
        'Download public Instagram Story Highlights in HD MP4 and JPG for free. Paste any Instagram Highlight link to save archived Story videos and photos fast without login.',
      keywords:
        'instagram highlights downloader, download instagram highlights, ig story highlights saver, save instagram highlight videos hd, instagram highlight photo downloader, free ig highlights download',
    },
    hero: {
      headline: 'Instagram Story Highlights Downloader in HD',
      subheadline:
        'Save public Instagram Story Highlights—videos and photos—in original HD MP4 and JPG quality directly from your browser. Any Video, Reel, Story, or Photo link also downloads here.',
      inputPlaceholder: 'Paste Instagram Highlight link (e.g. instagram.com/stories/highlights/...)...',
      supportedNote: 'Public Story Highlights · HD MP4 & JPG · Anonymous · Works with all Instagram links',
    },
    guide: {
      sectionTitle: 'How to download Instagram Highlights in 3 easy steps',
      sectionSubtitle: 'Archive public Story Highlights directly to your phone or computer with zero apps.',
      steps: [
        {
          number: '01',
          title: 'Copy the Instagram Highlight link',
          description:
            'Open the profile’s Highlight bubble on Instagram, tap the Share or three-dot menu inside the Highlight, and tap Copy Link.',
          visualCaption: 'Step 1 · Copy Highlight Link',
          imageBaseName: 'step-1',
        },
        {
          number: '02',
          title: 'Paste the Highlight URL into ReelSnap',
          description:
            'Paste your copied /stories/highlights/ or /s/ link into the downloader bar above and click Download to load available public items.',
          visualCaption: 'Step 2 · Paste & Inspect',
          imageBaseName: 'step-2',
        },
        {
          number: '03',
          title: 'Download Highlight videos & photos in HD',
          description:
            'Save individual Highlight slides or click Download All to keep HD MP4 videos and JPG images permanently on your device.',
          visualCaption: 'Step 3 · Save Highlight Media',
          imageBaseName: 'step-3',
        },
      ],
    },
    features: {
      sectionTitle: 'Fast, clean Instagram Highlights saving in your browser',
      sectionSubtitle: 'Original vertical resolution with zero login or software requirements.',
      cards: [
        {
          title: 'Supports Direct & Short Highlight Links',
          meta: '/stories/highlights/ · /s/ share links',
          description:
            'Automatically resolves Instagram Highlight share URLs and extracts public video and photo slides in full quality.',
        },
        {
          title: 'Original HD MP4 Videos & JPG Photos',
          meta: 'Original audio · No watermark',
          description:
            'Saves Highlight video clips with original sound and full-resolution photo slides without compression or logos.',
        },
        {
          title: 'Anonymous Browser Utility',
          meta: 'No Instagram sign-in needed',
          description:
            'Works on Android, iPhone, Windows, and macOS right inside your web browser—no password or extension needed.',
        },
        {
          title: 'Universal Downloader Across All Pages',
          meta: 'Highlights · Reels · Videos · Photos',
          description:
            'Paste any other Instagram link right here and ReelSnap instantly downloads it without switching pages.',
        },
      ],
    },
    faq: {
      sectionTitle: 'Instagram Highlights Downloader FAQ',
      sectionSubtitle: 'Answers to common questions about saving Instagram Highlights.',
      items: [
        {
          question: 'How do I get the link to an Instagram Highlight?',
          answer:
            'Open the Highlight on a public Instagram profile, tap the three-dot menu or Share arrow at the bottom right, and select Copy Link.',
        },
        {
          question: 'Can I download Highlights from private Instagram profiles?',
          answer:
            'No. Private profiles and login-gated Highlights cannot be fetched without logging in. ReelSnap only supports publicly accessible links.',
        },
        {
          question: 'Are Highlight videos downloaded with sound?',
          answer:
            'Yes. Any extracted Highlight video is downloaded as an MP4 file with its original audio track included.',
        },
        {
          question: 'Can I paste a Reel or Photo link on the Highlights page?',
          answer:
            'Yes! Every page on ReelSnap accepts any public Instagram URL and extracts it immediately.',
        },
        {
          question: 'Is ReelSnap free to use for downloading Highlights?',
          answer:
            'Yes, completely free with unlimited public downloads and no registration.',
        },
      ],
    },
  },
};

export const TOOL_PAGE_LIST: ToolPageConfig[] = [
  TOOL_PAGES.home,
  TOOL_PAGES.video,
  TOOL_PAGES.reels,
  TOOL_PAGES.story,
  TOOL_PAGES.photos,
  TOOL_PAGES.highlights,
];

export const DEDICATED_TOOLS: ToolPageConfig[] = TOOL_PAGE_LIST.filter((p) => p.id !== 'home');
