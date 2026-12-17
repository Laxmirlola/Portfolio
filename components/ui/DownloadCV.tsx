import React from "react";
import Button from "../Button";

interface DownloadCVProps {
  fileUrl: string;
  fileName: string;
}

// A real link (not a JS click handler) so the resume opens or downloads
// even before scripts load, and crawlers and screen readers can see it.
const DownloadCV: React.FC<DownloadCVProps> = ({ fileUrl, fileName }) => (
  <a href={fileUrl} download={fileName} aria-label="Download my resume (PDF)">
    <Button
      title="Resume"
      icon={<img src="/assets/download.svg" alt="" />}
      position="right"
      as="span"
    />
  </a>
);

export default DownloadCV;
