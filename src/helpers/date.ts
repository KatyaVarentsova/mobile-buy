export const gatFullFormattedDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-Us', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    }).format(date)
}