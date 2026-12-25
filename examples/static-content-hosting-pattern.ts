import { App, Stack } from "aws-cdk-lib";
import { CachePolicy, Distribution, OriginRequestPolicy } from "aws-cdk-lib/aws-cloudfront";
import { HttpOrigin, S3BucketOrigin } from "aws-cdk-lib/aws-cloudfront-origins";
import { BlockPublicAccess, Bucket } from "aws-cdk-lib/aws-s3";
import { BucketDeployment, Source } from "aws-cdk-lib/aws-s3-deployment";

const stack = new Stack(new App(), "TernIslandFerry");

const files = new Bucket(stack, "Files", {
  blockPublicAccess: BlockPublicAccess.BLOCK_ALL,
});

const web = new Distribution(stack, "Web", {
  defaultRootObject: "index.html",
  // Every request goes to storage by default; no server is involved.
  defaultBehavior: { origin: S3BucketOrigin.withOriginAccessControl(files) },
  additionalBehaviors: {
    // Only the live seat count reaches the app server.
    "/seats": {
      origin: new HttpOrigin("app.ternisland.example"),
      cachePolicy: CachePolicy.CACHING_DISABLED,
      originRequestPolicy: OriginRequestPolicy.ALL_VIEWER_EXCEPT_HOST_HEADER,
    },
  },
});

new BucketDeployment(stack, "Upload", {
  // index.html, ferry.css, island.jpg, timetable.pdf, booking.js
  sources: [Source.asset("./public")],
  destinationBucket: files,
  distribution: web,
});
