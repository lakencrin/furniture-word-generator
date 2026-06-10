import { FurnitureInputFormData, FurnitureData } from '../interfaces/FurnitureFormData'

export default function calculateFurnitureData(
    inputData: FurnitureInputFormData
): FurnitureData {
    const {width, height, depth} = {...inputData}
    const widthM = width / 1000
    const heightM = height / 1000
    const depthM = depth / 1000

    const material = 'ЛДСП'
    const boxPrice = 10000
    
    const materialBodyPrice = materialBodyPrices[material]
    if (materialBodyPrice === undefined) {
        throw new Error('No price for given material')
    }
    const materialFacadePrice = materialFacadePrices[material]
    if (materialFacadePrice === undefined) {
        throw new Error('No price for given material')
    }

    const bodyArea = heightM * depthM * 2 + widthM * depthM * 2 + heightM * depthM * inputData.partitionCount
    const facadeArea = widthM * heightM
    const shelfArea = widthM / (inputData.partitionCount + 1) * depthM * inputData.shelfCount

    const bodyPrice = (bodyArea + shelfArea) * materialBodyPrice
    const facadePrice = facadeArea * materialFacadePrice
    const allBoxPrice = inputData.boxCount * boxPrice

    const totalPrice = Math.trunc(bodyPrice + facadePrice + allBoxPrice)

    const lastDate = new Date()
    lastDate.setDate(lastDate.getDate() + 3)

    const lastDateStr = lastDate.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'numeric',
    })

    return {
        width: Number(inputData.width),
        height: Number(inputData.height),
        depth: Number(inputData.depth),
        totalSum: totalPrice,
        lastDate: lastDateStr,
    }
}

const materialBodyPrices: Record<string, number> = {
    'ЛДСП': 7500,
}

const materialFacadePrices: Record<string, number> = {
    'ЛДСП': 17500,
    'МДФ мыло': 33000,
    'МДФ фрезерованный': 43000,
    'Шпон': 50000,
    'Массив': 60000,
}