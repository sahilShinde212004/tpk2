function generateCruiseHTML(processedItinerary) {
    const imagePath = "http://www.travelpack.com/public/imagedb/rich/"; 
    
    let finalHTML = "";

    processedItinerary.forEach((item, index) => {
        // Ensure day numbers look like "01", "02"
        let dayString = item.isRange ? 
            `&DAY${item.startDay.toString().padStart(2, '0')} - &DAY${item.endDay.toString().padStart(2, '0')}` : 
            `&DAY${item.startDay.toString().padStart(2, '0')}`;
        
        // Alternates true/false on every item
        let visualOddEven = (index + 1) % 2 !== 0; 

        finalHTML += `<tr>\n`;

        if (visualOddEven) {
            finalHTML += `\t<td class="rich-image-left"><img class="rich-image" src="${imagePath}"></td>\n`;
            finalHTML += `\t<td class="rich-text-right">\n\t\t<h3 class="rich-heading"> ${dayString} - ${item.header} </h3>\n\n${item.description}<br>\n\n\t</td>\n`;
        } else {
            finalHTML += `\t<td class="rich-text-left">\n\t\t<h3 class="rich-heading"> ${dayString} - ${item.header} </h3>\n\n${item.description}<br>\n\n\t</td>\n`;
            finalHTML += `\t<td class="rich-image-right"><img class="rich-image" style="float: right" src="${imagePath}"></td>\n`;
        }
        
        finalHTML += `</tr>\n\n`;
    });

    return finalHTML;
}
