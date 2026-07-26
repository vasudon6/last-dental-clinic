const fs = require('fs');
const path = 'src/store/AdminContext.tsx';
let content = fs.readFileSync(path, 'utf8');

const replacement = `
        const rawData = docSnap.data();
        
        // Deep merge helper for arrays
        const mergeArray = (defaultArr, rawArr) => {
          if (!rawArr) return defaultArr;
          const merged = [...rawArr];
          defaultArr.forEach(defaultItem => {
            const index = merged.findIndex(item => item.id === defaultItem.id);
            if (index === -1) {
              merged.push(defaultItem); // Missing in DB, add default
            } else {
              // Exists in DB, but we should fallback empty string fields to default values
              const itemToUpdate = merged[index];
              let updated = false;
              Object.keys(defaultItem).forEach(key => {
                if ((itemToUpdate[key] === undefined || itemToUpdate[key] === null || itemToUpdate[key] === '') && defaultItem[key]) {
                  itemToUpdate[key] = defaultItem[key];
                  updated = true;
                }
              });
              if (updated) {
                 merged[index] = itemToUpdate;
              }
            }
          });
          return merged;
        };

        const data = { 
          ...DEFAULT_DATA, 
          ...rawData,
          generalImages: mergeArray(DEFAULT_DATA.generalImages, rawData.generalImages),
          services: mergeArray(DEFAULT_DATA.services, rawData.services),
          doctors: mergeArray(DEFAULT_DATA.doctors, rawData.doctors),
          reviews: mergeArray(DEFAULT_DATA.reviews, rawData.reviews),
          transformations: mergeArray(DEFAULT_DATA.transformations, rawData.transformations),
        } as AppData;
`;

const regex = /const rawData = docSnap\.data\(\);[\s\S]*?const data = \{[\s\S]*?\} as AppData;/;
content = content.replace(regex, replacement.trim());

fs.writeFileSync(path, content);
