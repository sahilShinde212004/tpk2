function generateIndiaSriLankaHTML(processedItinerary) {
    const imagePath = "http://www.travelpack.com/public/imagedb/rich/"; 
    
    const formatDate = (dateObj) => {
        const options = { weekday: 'short', day: 'numeric', month: 'long' };
        return dateObj.toLocaleDateString('en-GB', options);
    };
    
    let finalHTML = "";

    processedItinerary.forEach((item, index) => {
        // IMPROVED: Keeps the City name and puts the date in parentheses
        const displayDate = formatDate(item.date);
        
        // Ensure day numbers look like "01", "02"
        let dayString = item.isRange ? 
            `&DAY${item.startDay.toString().padStart(2, '0')} - &DAY${item.endDay.toString().padStart(2, '0')}` : 
            `&DAY${item.startDay.toString().padStart(2, '0')}`;
        
        let isLastDay = (index === processedItinerary.length - 1);
        let visualOddEven = (index + 1) % 2 !== 0; 

        finalHTML += `<tr>\n`;

        if (isLastDay) {
            finalHTML += `\t<td class="rich-full-width">\n`;
            finalHTML += `\t\t<h3 class="rich-heading"> ${dayString} - ${item.header} </h3>\n\n`;
            finalHTML += `${item.description}<br>\n\n\t</td>\n`;
        } else if (visualOddEven) {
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