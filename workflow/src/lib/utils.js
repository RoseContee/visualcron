export const getDialogWidth = dialog => {
    return dialog === 'If' ? 300
        : dialog === 'Switch' ? 450
        : dialog === 'TryCatch' ? 400
        : dialog === 'While' ? 300
        : dialog === 'DoWhile' ? 300
        : dialog === 'For' ? 360
        : dialog === 'ForEach' ? 340
        : dialog === 'Flow' ? 320
        : dialog === 'Assign' ? 240
        : null
}
