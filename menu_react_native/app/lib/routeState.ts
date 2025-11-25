let _product: object | undefined = undefined;

export function setProduct(item?: object) {
  _product = item;
}

export function getProduct(): object | undefined {
  return _product;
}

export function clearProduct() {
  _product = undefined;
}

export default {
  setProduct: setProduct,
  getProduct: getProduct,
  clearProduct: clearProduct,
};
