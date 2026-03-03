let Items = [
    { id: 1, title:"Inception", director:"Christopher Nolan", genre:"Action", year: 2010, rating: 3.0},
    { id: 2, title:"Parasite", director:"Bong Joon-ho", genre:"Drama", year: 2018, rating: 5.0},
    { id: 3, title:"Avatar", director:"Emma Waston", genra:"Horror", year: 2005, rating: 9.0},
    { id: 4, title:"Harry Potter", director:"JK Rowling", genre:"Fantasy", year: 2009, rating: 8.5},
    { id: 5, title:"Alone", direction:"Tom Cruise", genre:"Comedy", year: 1998, rating: 7.9},
];

function addItem() {
        let id = Number(prompt("Nhập ID:"));
        if (items.find(x => x.id === id)) {
        console.log("ID đã tồn tại, vui lòng chọn ID khác");
        return;
        }
}
function deleteItem() {

        let id = string(prompt("Nhập tiêu đề cần xoá:"));

        let index = items.findIndex(x => x.id === id);

        if (index === -1) {
            console.log("Không tìm thấy phim nào có tiêu đề");
            return;
        }

        let confirmDelete = prompt("Bạn có muốn xoá phim này không? (có/không)");

        if (confirmDelete === "có") {
            transactions.splice(index, 1);
            console.log("Đã xóa");
        if (confirmDelete === "không") {
            transactions.splice(index, +1);
            console.log("Đã huỷ thao tác xoá");
            }
  }
}

function showAll() {
        console.log("---------- DANH SÁCH ----------");

        if (items.length === 0) {
            console.log("Danh sách rỗng");
            return;
        } 
        transactions.forEach(t => {
        console.log("ID:", t.id, "|", t.title, "|", t.director, "|", t.genre, "|", t.year, "|", t.rating);
        console.log("-------------------------------");
        
  } );
}

function updateItem() {

        let total = String(prompt("Nhập tên phim cần sửa:"));

        let transaction = transactions.find(t => t.title === title);

        if (!transaction) {
            console.log("Phim không có trong watchlist");

        let result = items.filter(x => x.genre );

        console.table(result);
            return;
        }

        

}

function searchItem() {

        let keyword = prompt("Nhập từ khóa:");

        let result = transactions.filter(t =>
            t.description.toLowerCase().includes(keyword.toLowerCase()) ||
            t.note.toLowerCase().includes(keyword.toLowerCase())
        );

        console.table(result);
}

function filterItem() {
  let result = items.filter(x => x.genre );

  console.table(result);

  let total = result.reduce( x => x.genre === genre );

  console.log("Hiện tại watchlist chưa có phim thể loại này", total);
}

function scoreItem() {

}

function sortItem() {

  let sorted = [...transactions];

  sorted.sort((a, b) =>
    Math.abs(b.year) - Math.abs(a.year)
  );
  sorted.sort((b, a) =>
    Math.abs(a.year) - Math.abs(b.year)
  );

  console.table(sorted);
}

function generateItem() {

}

while (true) {

  let choice = prompt(`
1. Thêm phim
2. Xoá phim
3. Hiển thị danh sách phim
4. Cập nhật thông tin phim
5. Tìm kiếm phim
6. Lọc phim theo thể loại
7. Tính điểm trung bình watchlist
8. Sắp xếp watchlist theo năm phát hành
9. Phân tích mức độ "cổ điển" vs "hiện đại"
0. Thoát
`);

  switch (choice) {
    case "1":
      addItem();
      break;
    case "2":
      deleteItem();
      break;
    case "3":
      showAll();
      break;
    case "4":
      updateItem();
      break;
    case "5":
      searchItem();
      break;
    case "6":
      filterItem();
      break;
    case "7":
      scoreItem();
      break;
    case "8":
      sortItem();
      break;
    case "9":
      generateItem();
      break;
    case "0":
      console.log("Thoát chương trình");
      break;
    default:
      console.log("Lựa chọn không hợp lệ");
  }

  if (choice === "0") break;
}


