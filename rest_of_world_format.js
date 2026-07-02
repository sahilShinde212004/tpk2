function generateRestOfWorldHTML(processedItinerary) {
    const imagePath = "http://www.travelpack.com/public/imagedb/rich/";

    let finalHTML = "";

    processedItinerary.forEach((item, index) => {
        // Ensure day numbers look like "01", "02"
        let dayString = item.isRange ?
            `&DAY${item.startDay.toString().padStart(2, '0')} - &DAY${item.endDay.toString().padStart(2, '0')}` :
            `&DAY${item.startDay.toString().padStart(2, '0')}`;

        let isLastDay = (index === processedItinerary.length - 1);

        finalHTML += `<tr>\n`;

        if (isLastDay) {
            // ALWAYS FULL WIDTH FOR LAST DAY
            finalHTML += `\t<td class="rich-full-width">\n`;
            finalHTML += `\t\t<h3 class="rich-heading"> ${dayString} - ${item.header} </h3>\n\n`;
            finalHTML += `${item.description}<br>\n\n\t</td>\n`;
        } else {
            // CYCLE EVERY 6 DAYS:
            // 0: Left Image
            // 1: Full Width
            // 2: Full Width
            // 3: Left Text (Image on Right)
            // 4: Full Width
            // 5: Full Width
            let cycle = index % 6;

            if (cycle === 0) {
                // Left Image
                finalHTML += `\t<td class="rich-image-left"><img class="rich-image" src="${imagePath}"></td>\n`;
                finalHTML += `\t<td class="rich-text-right">\n\t\t<h3 class="rich-heading"> ${dayString} - ${item.header} </h3>\n\n${item.description}<br>\n\n\t</td>\n`;
            } else if (cycle === 3) {
                // Left Text (Image Right)
                finalHTML += `\t<td class="rich-text-left">\n\t\t<h3 class="rich-heading"> ${dayString} - ${item.header} </h3>\n\n${item.description}<br>\n\n\t</td>\n`;
                finalHTML += `\t<td class="rich-image-right"><img class="rich-image" style="float: right" src="${imagePath}"></td>\n`;
            } else {
                // Full Width
                finalHTML += `\t<td class="rich-full-width">\n`;
                finalHTML += `\t\t<h3 class="rich-heading"> ${dayString} - ${item.header} </h3>\n\n`;
                finalHTML += `${item.description}<br>\n\n\t</td>\n`;
            }
        }
        finalHTML += `</tr>\n\n`;
    });

    return finalHTML;
}
