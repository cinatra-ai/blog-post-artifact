import type { SemanticArtifactManifest } from "@cinatra-ai/sdk-extensions";

// `@cinatra-ai/blog-post-artifact` models already-written blog post bodies as
// semantic artifacts. It is distinct from the in-pipeline blog-post operational
// record, which remains relational. This artifact type covers posts uploaded
// into the library OR exported from external sources, classified from bytes
// alone.
//
// Bytes-only matcher; text/markdown only. text/html is NOT in the LLM capability
// registry, and application/pdf is too generic to safely classify as a blog post
// without front-matter signals. No connectorRef.
export const blogPostArtifactManifest: SemanticArtifactManifest = {
  accepts: {
    file: {
      mimeTypes: ["text/markdown"],
    },
  },
  skills: {
    matchers: ["@cinatra-ai/blog-post-matcher-skill:blog-post-matcher"],
  },
  matcherConfidenceThreshold: 0.7,
  objectTypes: [
    {
      type: "@cinatra-ai/blog-post-artifact:post",
      claim: "dedicated",
      dispositions: {
        projection: "artifact-safe",
        pinnable: true,
        snapshotPolicy: "content",
        sensitivity: "normal",
        mutability: "draftable",
      },
      schema: {
        type: "object",
        properties: {
          title: {
            type: "string",
          },
          bodyMarkdown: {
            type: "string",
          },
          // The application reserves `excerpt` for its own artifact row summary.
          postExcerpt: {
            type: "string",
          },
          createdByRunId: {
            type: "string",
          },
          // The address the WordPress publish agent writes back onto a post
          // after it published it (its write-back step, through objects_update).
          wordpressPublishedUrl: {
            type: "string",
          },
          wordpressPublishedExternalId: {
            type: "string",
          },
          wordpressPublishedRevisionId: {
            type: "string",
          },
          // The site the post was published to: its name and its address.
          wordpressPublishedSiteName: {
            type: "string",
          },
          wordpressPublishedSiteUrl: {
            type: "string",
          },
          // The address the LinkedIn publish agent writes onto the blog post a
          // LinkedIn post announces, after it posted it (through objects_update).
          // Its publish refuses a blog post that already carries one.
          linkedinPublishedUrl: {
            type: "string",
          },
          linkedinPublishedExternalId: {
            type: "string",
          },
          linkedinPublishedRevisionId: {
            type: "string",
          },
          // The LinkedIn account that post was published with.
          linkedinPublishedAccountId: {
            type: "string",
          },
          linkedinPublishedAccountName: {
            type: "string",
          },
          // The claim the LinkedIn publish agent sets on the blog post right
          // before it posts (the run that holds it and when it took it), and
          // clears when the run is done, so a second run started at the same
          // moment finds the post taken and posts nothing.
          linkedinPublishClaimRunId: {
            type: "string",
          },
          linkedinPublishClaimAt: {
            type: "string",
          },
        },
        additionalProperties: true,
        // Artifact reads return the draft excerpt and publish agent fields.
        // `address` passes only as an http or https URL.
        "x-cinatra-published": {
          postExcerpt: "text",
          wordpressPublishedUrl: "address",
          wordpressPublishedExternalId: "text",
          wordpressPublishedRevisionId: "text",
          wordpressPublishedSiteName: "text",
          wordpressPublishedSiteUrl: "address",
          linkedinPublishedUrl: "address",
          linkedinPublishedExternalId: "text",
          linkedinPublishedRevisionId: "text",
          linkedinPublishedAccountId: "text",
          linkedinPublishedAccountName: "text",
          linkedinPublishClaimRunId: "text",
          linkedinPublishClaimAt: "text",
        },
      },
    },
  ],

  // NO DISPLAY OF ITS OWN: this extension registers no renderer for any slot.
  // A blog post is drawn by the display of its content type -- markdown by the
  // Markdown extension's display. The modules under src/renderers stay in the
  // tree, unregistered and unexported.
};

export {
  type ArtifactRendererProps,
  ARTIFACT_RENDERER_PROPS_API_VERSION,
} from "./artifact-renderer-props";

export {
  type ArtifactContentProjection,
  type ArtifactContentAbsence,
  type ArtifactContentClass,
  ARTIFACT_CONTENT_CHANNEL_VERSION,
} from "./artifact-content-channel";

// TYPES ONLY, AND FROM THE SANITIZER-FREE CONTRACT MODULE. The view leaf reaches
// the host-provided sanitizer, and a type re-export from THAT module would make
// a compiler follow it there. This root module must stay resolvable with nothing
// installed.
export type { TextView, TextFloorReason } from "./renderers/text-view-contract";
