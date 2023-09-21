class Helper {
  static removeItemFromList(arr, selectedItemId) {
    const updatedList = Array.from(arr);

    const index = updatedList.indexOf((item) => item.id === selectedItemId);

    if (index > 1) {
      updatedList.splice(index, 1);
    }

    return updatedList;
  }
}

export default Helper;
