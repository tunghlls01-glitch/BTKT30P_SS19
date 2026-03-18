let contacts = [
    {id: 1, name: "Nguyễn Văn An", SĐT: "0901234567", email: "nguyenvanan@email.com"},
    {id: 2, name: "Trần Thị Bình", SĐT: "0912345678", email: "tranthibinh@email.com"},
    {id: 3, name: "Lê Văn Cường", SĐT: "0923456789", email: "levancuong@email.com"},
    {id: 4, name: "Hoàng Văn Em", SĐT: "0945678901", email: "phamthidung@email.com"},
    {id: 5, name: "Nguyễn Văn An", SĐT: "0901234567", email: "hoangvanem@email.com"},

];

//hiển thị
let tbody = document.getElementById("contact-tbody");
function render() {
    let str = "";
    for (let i = 0; i < contacts.length; i++) {
        str += `
            <tr>
                <td>${contacts[i].id}</td>
                <td>${contacts[i].name}</td>
                <td>${contacts[i].SĐT}</td>
                <td>${contacts[i].email}</td>
                <td>
                  <div class="action-buttons">
                    <button id="editContacts" class="btn-edit" onclick="editContact(${i})">Sửa</button>
                    <button class="btn-delete" onclick="deleteContact(${i})">Xóa</button>
                  </div>
                </td>
              </tr>
        ` 
    }
    tbody.innerHTML = str;
    localStorage.setItem("contacts", JSON.stringify(contacts));
};
render();

// xóa
function deleteContact(index) {
    let check = confirm(`Bạn có muốn xóa "${contacts[index].name}" không ? `);
    if (check) {
        contacts.splice(index, 1);
        localStorage.setItem("contacts", JSON.stringify(contacts));
        render();
        alert("Xóa thành công");
    } else {
        alert("Đã hủy thao tác")
    }
}
// Sửa 

function editContact(index) {
    //lấy id
    let contact_name = document.getElementById("contact-name");
    let contact_phone = document.getElementById("contact-phone");
    let contact_email = document.getElementById("contact-email");
    let editContact = document.getElementById("editContacts");
    //thêm
    let id = contacts[index].id
    let name = contact_name.value.trim();
    let SĐT = contact_phone.value;
    let email = contact_email.value.trim();
    let newObjectContacts = {
        id,
        name,
        SĐT: Number(SĐT),
        email,
    }
}   