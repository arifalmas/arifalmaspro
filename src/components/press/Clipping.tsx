"use client";

import Image from "next/image";
import { useRef } from "react";
import { PRESS } from "@/data/press";

/** A button that opens the whole newspaper page. */
export function Clipping() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button type="button" className="press-open" onClick={() => dialog.current?.showModal()}>
        See the newspaper page ⤢
      </button>

      <dialog ref={dialog} className="press-dialog" aria-label={`${PRESS.outlet} page`} onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <form method="dialog">
          <a href={PRESS.url} target="_blank" rel="noopener">
            Read it on {PRESS.outlet} ➔
          </a>
          <button type="submit">Close ✕</button>
        </form>
        <div>
          <Image
            src={PRESS.image}
            alt={`${PRESS.outlet}, ${PRESS.dateLabel}: the feature "${PRESS.headline}" about Arif Almas`}
            width={2000}
            height={1230}
            sizes="1400px"
          />
        </div>
      </dialog>
    </>
  );
}
