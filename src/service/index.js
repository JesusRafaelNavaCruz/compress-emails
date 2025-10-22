import { crush } from "html-crush";

export const crushHtml = (html) => {

    const result = crush(html, {
      removeComments: false,
      removeHTMLComments: false,
      removeCSSComments: true,
      removeLineBreaks: true,
      removeIndentations: true,
      collapseWhitespaces: true,
      lineLengthLimit: 500,
      ignoreHTMLCommentsContaining: ["[if", "[endif]"],
    });

    return result;
    
} 