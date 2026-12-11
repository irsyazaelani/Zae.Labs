import React from "react";
import { ModelProvider } from "@/lib/kenari-api";

export function ModelProviderIcon({
  provider = "kenari",
  size = 15,
}: {
  provider?: ModelProvider | string;
  size?: number;
}) {
  switch (provider) {
    case "qwen":
      // Alibaba Qwen signature violet multi-facet hexagon / Q blossom mark
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="qwenGrad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8B7CFF" />
              <stop offset="1" stopColor="#5B4DF0" />
            </linearGradient>
          </defs>
          <path
            d="M12 2.4L15.6 4.5L19.8 5.8L20.2 10.2L21.6 13.8L18.7 17.2L17.4 20.6L13.1 19.9L9.5 21.6L6.6 18.4L3 16.9L4.2 12.6L2.6 8.8L5.9 6.1L7.8 2.9L12 4.1V2.4Z"
            fill="url(#qwenGrad)"
            fillOpacity="0.22"
            stroke="#9487FF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="4.1" stroke="#C4B5FD" strokeWidth="1.75" />
          <path d="M14.4 14.4L17.8 17.8" stroke="#C4B5FD" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case "anthropic":
      // Claude warm coral starburst
      return (
        <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <g stroke="#E87B58" strokeWidth="1.45" strokeLinecap="round">
            <line x1="9" y1="2.1" x2="9" y2="15.9" />
            <line x1="2.1" y1="9" x2="15.9" y2="9" />
            <line x1="4.1" y1="4.1" x2="13.9" y2="13.9" />
            <line x1="13.9" y1="4.1" x2="4.1" y2="13.9" />
            <line x1="6.3" y1="2.6" x2="11.7" y2="15.4" />
            <line x1="2.6" y1="6.3" x2="15.4" y2="11.7" />
          </g>
          <circle cx="9" cy="9" r="1.5" fill="#0d0d10" />
        </svg>
      );

    case "openai":
      // OpenAI interlocking 6-loop knot
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className="text-zinc-100" aria-hidden="true">
          <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
        </svg>
      );

    case "google":
      // Gemini 4-point sparkle
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="geminiGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#60A5FA" />
              <stop offset="0.55" stopColor="#818CF8" />
              <stop offset="1" stopColor="#C084FC" />
            </linearGradient>
          </defs>
          <path
            d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81"
            fill="url(#geminiGrad)"
          />
        </svg>
      );

    case "deepseek":
      // DeepSeek sapphire blue whale silhouette
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M19.8 11.4C19.5 8.1 16.9 6.2 13.7 6.8C12.3 7.1 11.4 8 10.6 9C9.4 7.7 7.6 7.5 6.4 8.7C5.4 9.7 5.4 11.2 6 12.4C4.9 13.2 4.1 14.5 4.2 16C4.4 18.4 7.2 19.8 11.4 19.8C16.2 19.8 20.1 16.5 19.8 11.4Z"
            fill="#4D6BFE"
          />
          <path
            d="M16.2 6.8C16.9 5.3 18.2 4.6 19.6 4.8C19.2 6 18.4 6.8 17.5 7.4"
            stroke="#93C5FD"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="14.6" cy="12" r="1.15" fill="#ffffff" />
        </svg>
      );

    case "kimi":
      // Moonshot Kimi crisp geometric K. mark
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M4.2 3.2V12.8M4.2 8.2L10.4 3.2M6.8 6.2L11.2 12.8"
            stroke="#F4F4F6"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12.2" cy="4.2" r="1.15" fill="#F4F4F6" />
        </svg>
      );

    case "glm":
      // Zhipu AI GLM geometric Z prism in sky blue
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 6.5H19L15.5 10.5H8.5L5 6.5Z"
            fill="#38BDF8"
          />
          <path
            d="M19 6.5L5 17.5H10.5L19 10.5V6.5Z"
            fill="#0EA5E9"
          />
          <path
            d="M5 17.5H19L15.5 13.5H8.5L5 17.5Z"
            fill="#7DD3FC"
          />
        </svg>
      );

    case "meta":
      // Meta continuous infinity ribbon
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6.8 7.5C4.5 7.5 2.8 9.6 2.8 12.4C2.8 15.1 4.4 16.8 6.3 16.8C8.3 16.8 9.9 14.5 12 11.4C14.1 8.3 15.7 7.5 17.4 7.5C19.6 7.5 21.2 9.5 21.2 12.3C21.2 15.1 19.6 16.8 17.6 16.8C15.7 16.8 14.2 15 12.9 12.9"
            stroke="#3B82F6"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "mistral":
      // Mistral stepped pixelated M mosaic
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="#FB923C" aria-hidden="true">
          <path d="M17.143 3.429v3.428h-3.429v3.429h-3.428V6.857H6.857V3.43H3.43v13.714H0v3.428h10.286v-3.428H6.857v-3.429h3.429v3.429h3.429v-3.429h3.428v3.429h-3.428v3.428H24v-3.428h-3.43V3.429z" />
        </svg>
      );

    case "xai":
      // xAI Grok forward slash orbital mark
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 19L15.5 4.5H19L8.5 19H5Z" fill="#F4F4F6" />
          <path d="M13 13.5L18.5 19H15L11.2 15.2" fill="#A1A1AA" />
          <path d="M5.5 5H9L11.5 8L9.6 10.2L5.5 5Z" fill="#A1A1AA" />
        </svg>
      );

    case "perplexity":
      // Perplexity geometric prism star
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.5V21.5M4.5 6.5L12 12L19.5 6.5M4.5 17.5L12 12L19.5 17.5M4.5 6.5V17.5M19.5 6.5V17.5"
            stroke="#22D3EE"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "cohere":
      // Cohere stacked organic capsules
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="12" height="5.5" rx="2.75" fill="#34D399" />
          <rect x="8" y="12.5" width="13" height="6" rx="3" fill="#10B981" />
        </svg>
      );

    default:
      // Kenari Emerald Crest
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.5L20 7.2V16.8L12 21.5L4 16.8V7.2L12 2.5Z"
            fill="#10B981"
            fillOpacity="0.22"
            stroke="#34D399"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="3" fill="#34D399" />
        </svg>
      );
  }
}
