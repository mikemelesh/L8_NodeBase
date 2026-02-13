function sortStringsIgnoreSpaces(strings) {
    return strings.sort((a, b) => {
        const aNoSpaces = a.replace(/\s/g, '');
        const bNoSpaces = b.replace(/\s/g, '');
        return aNoSpaces.localeCompare(bNoSpaces);
    });
}

module.exports = sortStringsIgnoreSpaces;
