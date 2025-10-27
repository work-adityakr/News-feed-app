// import React from 'react';

// const placeholderImage = 'https://via.placeholder.com/400x200.png?text=News';

// const ArticleCard = ({ article }) => {           
//   const { title, description, url, urlToImage } = article;
//   const imageUrl = urlToImage || placeholderImage;

//   return (
//     <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-700 overflow-hidden hover:shadow-xl transition-shadow duration-300 ease-in-out">
//       <a href={url} target="_blank" rel="noopener noreferrer">
//         <img
//           src={imageUrl}
//           alt={title || 'Article image'}
//           className="w-full h-48 object-cover"
//           onError={(e) => {
//             e.currentTarget.src = placeholderImage;
//           }}
//         />
//       </a>
//       <div className="p-4">
//         <h2 className="font-bold text-lg mb-2">
//           <a href={url} target="_blank" rel="noopener noreferrer" className="text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400">
//             {title || 'No Title Available'}
//           </a>
//         </h2>
//         <p className="text-gray-700 dark:text-gray-300 text-sm">
//           {description || 'No description available.'}
//         </p>
//       </div>
//     </div>
//   );
// };

// export default ArticleCard;



// src/components/ArticleCard.jsx

import React from 'react';

const placeholderImage = 'https://via.placeholder.com/400x200.png?text=News';

const ArticleCard = ({ article }) => {
  // --- MODIFIED: Destructure new property names ---
  const { webTitle, webUrl, fields } = article;
  
  // The Guardian provides fields.thumbnail and fields.bodyText
  // (We requested these in the API_URL with 'show-fields=thumbnail,bodyText')
  const title = webTitle;
  const url = webUrl;
  const description = fields.bodyText ? fields.bodyText.substring(0, 150) + '...' : 'No description available.';
  const imageUrl = fields.thumbnail || placeholderImage;
  // ------------------------------------------------

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-700 overflow-hidden hover:shadow-xl transition-shadow duration-300 ease-in-out">
      <a href={url} target="_blank" rel="noopener noreferrer">
        <img
          src={imageUrl}
          alt={title || 'Article image'}
          className="w-full h-48 object-cover"
          onError={(e) => {
            e.currentTarget.src = placeholderImage;
          }}
        />
      </a>
      <div className="p-4">
        <h2 className="font-bold text-lg mb-2">
          <a href={url} target="_blank" rel="noopener noreferrer" className="text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400">
            {title || 'No Title Available'}
          </a>
        </h2>
        <p className="text-gray-700 dark:text-gray-300 text-sm">
          {/* We use 'dangerouslySetInnerHTML' because 'bodyText' can contain HTML */}
          <span dangerouslySetInnerHTML={{ __html: description }} />
        </p>
      </div>
    </div>
  );
};

export default ArticleCard;