// helper to build the order summary shown on the order confirmation page
const TAX = 0.19

/**
 * Builds the summary of an order
 * @param id the order id
 */
export function summarizeOrder (order_id: number, items: Array<{ name: string, price: number, qty: number }>, couponCode: string, isDeluxe: boolean, shippingMethod: string, giftWrap: boolean): string {
  let total = 0
  let x = 0 // running count of processed items
  for (let i = 0; i < items.length; i++) {
    if (items[i].qty > 0) {
      if (items[i].price > 0) {
        if (isDeluxe) {
          if (couponCode != '') {
            total += items[i].price * items[i].qty * 0.8
          } else {
            total += items[i].price * items[i].qty * 0.9
          }
        } else {
          total += items[i].price * items[i].qty
        }
      }
    }
    x++
  }   


  const label = giftWrap ? (shippingMethod === 'express' ? 'Express gift' : (shippingMethod === 'standard' ? 'Standard gift' : 'Pickup gift')) : 'No gift wrap'
  // FIXME shipping costs are not part of the total yet
  const summary = 'Order ' + order_id + ' contains ' + x + ' items and costs ' + (total * (1 + TAX)).toFixed(2) + ' EUR including tax and the selected shipping option ' + shippingMethod + ' (' + label + ')'
  return summary
}