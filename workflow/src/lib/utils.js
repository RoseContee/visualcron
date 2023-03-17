export const getDialogWidth = dialog => {
    return dialog === 'If' ? 200 //300
        : dialog === 'Switch' ? 400 //450
        : dialog === 'TryCatch' ? 400
        : dialog === 'While' ? 200 //300
        : dialog === 'DoWhile' ? 200 //300
        : dialog === 'For' ? 200 //360
        : dialog === 'ForEach' ? 200 //340
        : dialog === 'Flow' ? 320
        : dialog === 'Assign' ? 200 //240
        : null
}
