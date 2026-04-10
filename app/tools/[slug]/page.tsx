import { notFound, redirect } from "next/navigation";
import { tools } from "@/data/tools";
import { getCurrentUserFromCookie } from "../../../lib/auth";
import { canUseTool } from "../../../lib/tool-access";

import ToolLayout from "@/components/tool-ui/ToolLayout";
import Base64Tool from "@/components/tools/Base64Tool";
import CharacterCounter from "@/components/tools/CharacterCounter";
import ColorConverter from "@/components/tools/ColorConverter";
import DataConverter from "@/components/tools/DataConverter";
import Generators from "@/components/tools/Generators";
import JsonFormatter from "@/components/tools/JsonFormatter";
import MarkdownPreview from "@/components/tools/MarkdownPreview";
import PasswordGenerator from "@/components/tools/PasswordGenerator";
import QrGenerator from "@/components/tools/QrGenerator";
import RandomNumberGenerator from "@/components/tools/RandomNumberGenerator";
import SlugGenerator from "@/components/tools/SlugGenerator";
import TextCase from "@/components/tools/TextCase";
import TextCleaner from "@/components/tools/TextCleaner";
import TextDiffChecker from "@/components/tools/TextDiffChecker";
import TextTransformer from "@/components/tools/TextTransformer";
import TextUtilities from "@/components/tools/TextUtilities";
import TimestampConverter from "@/components/tools/TimestampConverter";
import UrlEncoderDecoder from "@/components/tools/UrlEncoderDecoder";
import UuidGenerator from "@/components/tools/UuidGenerator";
import WordCounter from "@/components/tools/WordCounter";
import AdvancedPasswordGenerator from "@/components/tools/AdvancedPasswordGenerator";
import NumberListGenerator from "@/components/tools/NumberListGenerator";
import type { PlanName } from "@/lib/plans";


type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;

  const tool = tools.find((item) => item.slug === slug);

  if (!tool) {
    notFound();
  }
    const user = await getCurrentUserFromCookie();
  const userPlan = (user?.plan || "FREE") as PlanName;

  if (!canUseTool(tool.slug, userPlan)) {
  redirect(`/pricing?tool=${tool.slug}`);
}

  if (tool.slug === "password-generator") {
    return (
      <ToolLayout
        title="Password Generator"
        description="Generate a secure random password instantly."
      >
        <PasswordGenerator />
      </ToolLayout>
    );
  }
  if (tool.slug === "text-diff") {
  return (
    <ToolLayout
      title="Text Diff Checker"
      description="Compare two texts and find differences"
    >
      <TextDiffChecker />
    </ToolLayout>
  );
}
if (tool.slug === "uppercase-converter") {
  return (
    <ToolLayout
      title="Uppercase Converter"
      description="Convert text to uppercase"
    >
      <TextTransformer mode="uppercase" />
    </ToolLayout>
  );
}
if (tool.slug === "lowercase-converter") {
  return (
    <ToolLayout
      title="Lowercase Converter"
      description="Convert text to lowercase"
    >
      <TextTransformer mode="lowercase" />
    </ToolLayout>
  );
}
if (tool.slug === "reading-time-estimator") {
  return (
    <ToolLayout
      title="Reading Time Estimator"
      description="Estimate reading time for any text"
    >
      <TextUtilities mode="reading-time" />
    </ToolLayout>
  );
}

  if (tool.slug === "json-formatter") {
    return (
      <ToolLayout
        title="JSON Formatter"
        description="Format JSON instantly."
      >
        <JsonFormatter />
      </ToolLayout>
    );
  }

  if (tool.slug === "base64") {
    return (
      <ToolLayout
        title="Base64 Encoder / Decoder"
        description="Encode and decode Base64 text."
      >
        <Base64Tool />
      </ToolLayout>
    );
  }

  if (tool.slug === "text-case") {
    return (
      <ToolLayout
        title="Text Case Converter"
        description="Convert text to upper or lower case."
      >
        <TextCase />
      </ToolLayout>
    );
  }

  if (tool.slug === "qr-generator") {
    return (
      <ToolLayout
        title="QR Generator"
        description="Generate QR codes instantly."
      >
        <QrGenerator />
      </ToolLayout>
    );
  }

  if (tool.slug === "word-counter") {
    return (
      <ToolLayout
        title="Word Counter"
        description="Count words and characters in text instantly."
      >
        <WordCounter />
      </ToolLayout>
    );
  }

  if (tool.slug === "character-counter") {
    return (
      <ToolLayout
        title="Character Counter"
        description="Count characters in text instantly."
      >
        <CharacterCounter />
      </ToolLayout>
    );
  }

  if (tool.slug === "random-number") {
    return (
      <ToolLayout
        title="Random Number Generator"
        description="Generate random numbers instantly."
      >
        <RandomNumberGenerator />
      </ToolLayout>
    );
  }

  if (tool.slug === "slug-generator") {
    return (
      <ToolLayout
        title="Slug Generator"
        description="Generate SEO-friendly URL slugs."
      >
        <SlugGenerator />
      </ToolLayout>
    );
  }

  if (tool.slug === "url-encoder") {
    return (
      <ToolLayout
        title="URL Encoder"
        description="Encode URLs for safe usage."
      >
        <UrlEncoderDecoder mode="encode" />
      </ToolLayout>
    );
  }

  if (tool.slug === "url-decoder") {
    return (
      <ToolLayout
        title="URL Decoder"
        description="Decode encoded URLs."
      >
        <UrlEncoderDecoder mode="decode" />
      </ToolLayout>
    );
  }

  if (tool.slug === "uuid-generator") {
    return (
      <ToolLayout
        title="UUID Generator"
        description="Generate random UUIDs instantly."
      >
        <UuidGenerator />
      </ToolLayout>
    );
  }

  if (tool.slug === "timestamp-converter") {
    return (
      <ToolLayout
        title="Timestamp Converter"
        description="Convert Unix timestamps to readable dates."
      >
        <TimestampConverter />
      </ToolLayout>
    );
  }

  if (tool.slug === "color-converter") {
    return (
      <ToolLayout
        title="Color Converter"
        description="Convert HEX and RGB colors."
      >
        <ColorConverter />
      </ToolLayout>
    );
  }

  if (tool.slug === "markdown-preview") {
    return (
      <ToolLayout
        title="Markdown Preview"
        description="Preview Markdown instantly."
      >
        <MarkdownPreview />
      </ToolLayout>
    );
  }

  if (tool.slug === "text-diff") {
    return (
      <ToolLayout
        title="Text Diff Checker"
        description="Compare two texts and see differences."
      >
        <TextDiffChecker />
      </ToolLayout>
    );
  }

  if (tool.slug === "reverse-text") {
    return (
      <ToolLayout
        title="Reverse Text"
        description="Reverse any text instantly."
      >
        <TextTransformer mode="reverse" />
      </ToolLayout>
    );
  }

  if (tool.slug === "uppercase-converter") {
    return (
      <ToolLayout
        title="Uppercase Converter"
        description="Convert text to uppercase instantly."
      >
        <TextTransformer mode="uppercase" />
      </ToolLayout>
    );
  }

  if (tool.slug === "lowercase-converter") {
    return (
      <ToolLayout
        title="Lowercase Converter"
        description="Convert text to lowercase instantly."
      >
        <TextTransformer mode="lowercase" />
      </ToolLayout>
    );
  }

  if (tool.slug === "remove-extra-spaces") {
    return (
      <ToolLayout
        title="Remove Extra Spaces"
        description="Remove extra spaces from text."
      >
        <TextTransformer mode="remove-extra-spaces" />
      </ToolLayout>
    );
  }

  if (tool.slug === "capitalize-text") {
    return (
      <ToolLayout
        title="Capitalize Text"
        description="Capitalize words in text instantly."
      >
        <TextTransformer mode="capitalize" />
      </ToolLayout>
    );
  }

  if (tool.slug === "line-counter") {
    return (
      <ToolLayout
        title="Line Counter"
        description="Count lines in text instantly."
      >
        <TextUtilities mode="line-counter" />
      </ToolLayout>
    );
  }

  if (tool.slug === "sentence-counter") {
    return (
      <ToolLayout
        title="Sentence Counter"
        description="Count sentences in text instantly."
      >
        <TextUtilities mode="sentence-counter" />
      </ToolLayout>
    );
  }

  if (tool.slug === "paragraph-counter") {
    return (
      <ToolLayout
        title="Paragraph Counter"
        description="Count paragraphs in text instantly."
      >
        <TextUtilities mode="paragraph-counter" />
      </ToolLayout>
    );
  }

  if (tool.slug === "reading-time-estimator") {
    return (
      <ToolLayout
        title="Reading Time Estimator"
        description="Estimate reading time for any text."
      >
        <TextUtilities mode="reading-time" />
      </ToolLayout>
    );
  }

  if (tool.slug === "remove-line-breaks") {
    return (
      <ToolLayout
        title="Remove Line Breaks"
        description="Remove line breaks from text."
      >
        <TextCleaner mode="remove-line-breaks" />
      </ToolLayout>
    );
  }

  if (tool.slug === "remove-empty-lines") {
    return (
      <ToolLayout
        title="Remove Empty Lines"
        description="Remove empty lines from text instantly."
      >
        <TextCleaner mode="remove-empty-lines" />
      </ToolLayout>
    );
  }

  if (tool.slug === "duplicate-line-remover") {
    return (
      <ToolLayout
        title="Duplicate Line Remover"
        description="Remove duplicate lines from text."
      >
        <TextCleaner mode="duplicate-line-remover" />
      </ToolLayout>
    );
  }

  if (tool.slug === "line-numbering") {
    return (
      <ToolLayout
        title="Line Numbering"
        description="Add numbers to each line."
      >
        <TextCleaner mode="line-numbering" />
      </ToolLayout>
    );
  }

  if (tool.slug === "sort-lines") {
    return (
      <ToolLayout
        title="Sort Lines"
        description="Sort lines alphabetically."
      >
        <TextCleaner mode="sort-lines" />
      </ToolLayout>
    );
  }

  if (tool.slug === "randomize-lines") {
    return (
      <ToolLayout
        title="Randomize Lines"
        description="Shuffle lines randomly."
      >
        <TextCleaner mode="randomize-lines" />
      </ToolLayout>
    );
  }

  if (tool.slug === "csv-to-json") {
    return (
      <ToolLayout
        title="CSV to JSON"
        description="Convert CSV data to JSON."
      >
        <DataConverter mode="csv-to-json" />
      </ToolLayout>
    );
  }

  if (tool.slug === "json-to-csv") {
    return (
      <ToolLayout
        title="JSON to CSV"
        description="Convert JSON data to CSV."
      >
        <DataConverter mode="json-to-csv" />
      </ToolLayout>
    );
  }

  if (tool.slug === "hex-to-rgb") {
    return (
      <ToolLayout
        title="HEX to RGB"
        description="Convert HEX color to RGB."
      >
        <DataConverter mode="hex-to-rgb" />
      </ToolLayout>
    );
  }

  if (tool.slug === "rgb-to-hex") {
    return (
      <ToolLayout
        title="RGB to HEX"
        description="Convert RGB color to HEX."
      >
        <DataConverter mode="rgb-to-hex" />
      </ToolLayout>
    );
  }

  if (tool.slug === "html-escape") {
    return (
      <ToolLayout
        title="HTML Escape"
        description="Escape HTML characters."
      >
        <DataConverter mode="html-escape" />
      </ToolLayout>
    );
  }

  if (tool.slug === "html-unescape") {
    return (
      <ToolLayout
        title="HTML Unescape"
        description="Unescape HTML characters."
      >
        <DataConverter mode="html-unescape" />
      </ToolLayout>
    );
  }

  if (tool.slug === "lorem-ipsum-generator") {
    return (
      <ToolLayout
        title="Lorem Ipsum Generator"
        description="Generate placeholder text instantly."
      >
        <Generators mode="lorem" />
      </ToolLayout>
    );
  }

  if (tool.slug === "username-generator") {
    return (
      <ToolLayout
        title="Username Generator"
        description="Generate random usernames instantly."
      >
        <Generators mode="username" />
      </ToolLayout>
    );
  }

  if (tool.slug === "number-list-generator") {
  return (
    <ToolLayout
      title="Number List Generator"
      description="Generate lists of numbers instantly."
    >
      <NumberListGenerator />
    </ToolLayout>
  );
}

  if (tool.slug === "advanced-password-generator") {
  return (
    <ToolLayout
      title="Advanced Password Generator"
      description="Generate strong secure passwords."
    >
      <AdvancedPasswordGenerator />
    </ToolLayout>
  );
}

  return (
    <ToolLayout title={tool.name} description={tool.description}>
      <div className="rounded-2xl border border-dashed border-gray-300 p-6 text-gray-600">
        This tool page exists, but its custom UI is not connected yet.
      </div>
    </ToolLayout>
  );
}