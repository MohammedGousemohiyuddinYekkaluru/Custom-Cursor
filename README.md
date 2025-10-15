# Custom Cursor Effect

A simple JavaScript project that creates a **custom cursor** which follows the mouse movement inside a container.  


## Features

- Smooth cursor movement synced with mouse position
- Works inside a specific container (`#main`)
- Easy to customize (size, color, shape)

---

## JavaScript

```js
let main = document.querySelector('#main');
let cursor = document.querySelector('.cursor');

function movement(e){
    cursor.style.left = e.x + 'px';
    cursor.style.top =  e.y + 'px';
}

main.addEventListener('mousemove', movement);
```

---

## 👨‍💻 Author

### Mohammed Gouse Mohiyuddin Yekkaluru


