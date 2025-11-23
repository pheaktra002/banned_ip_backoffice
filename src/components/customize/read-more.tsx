import React, { useState } from 'react';

import {COLOR_FLAT} from "../../constants/constant-var";

function ReadMore({ text, maxLength = 100 }:{text:string,maxLength:number}) {


    const [isExpanded, setIsExpanded] = useState(false);

    const toggleReadMore = () => {
        setIsExpanded(!isExpanded);
    };
    const linkify = (link_text:string) => {
        const urlPattern = /(https?:\/\/[^\s]+)/g;
        return link_text.replace(urlPattern, (url:string) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`);
    }
    const truncatedText = text.length > maxLength ? `${text.substring(0, maxLength)  }...` : text;

  // eslint-disable-next-line react/no-danger
    const truncateTextLink = (<p dangerouslySetInnerHTML={{ __html: linkify(truncatedText) }} style={{marginTop: '0px',marginBottom:'0'}}  />)
  // eslint-disable-next-line react/no-danger
    const unTruncateTextLink = (<p dangerouslySetInnerHTML={{ __html: linkify(text) }} style={{marginTop: '0px',marginBottom:'0'}}  />)

    return (
            <div>
                {isExpanded ? unTruncateTextLink : truncateTextLink}
                {text.length > maxLength && (
                  // eslint-disable-next-line jsx-a11y/click-events-have-key-events,jsx-a11y/no-static-element-interactions
                    <span onClick={toggleReadMore} style={{ color: COLOR_FLAT.primary, cursor: 'pointer' }}>
                        {isExpanded ? ' Read Less' : ' Read More'}
                      </span>
                )}
            </div>
    );
}

export default ReadMore;
