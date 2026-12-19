// Where a signed-in person's study is kept. Inside Claude only the diary can be saved (diary.js). On the website the whole study is (sync.js).
import*as Diary from'./diary.js';import*as Site from'./sync.js';
const I=()=>window.TLW?Site:Diary;
export const status=()=>I().status(),holdBox=()=>I().holdBox(),kick=()=>I().kick(),forget=id=>I().forget(id),release=()=>I().release(),erase=()=>I().erase(),restart=()=>I().restart(),start=()=>I().start();
