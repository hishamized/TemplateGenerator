class TemplateBuilder {
// Show dialog to pick table size
showTableDialog() {
	document.getElementById('tableDialog').style.display = 'flex';
}

// Called when user confirms table size
confirmAddTable() {
	const rows = parseInt(document.getElementById('tableRows').value, 10) || 2;
	const cols = parseInt(document.getElementById('tableCols').value, 10) || 2;
	document.getElementById('tableDialog').style.display = 'none';
	this.addTable(rows, cols);
}
// Toolbar and selection logic moved from index.html
initToolbar() {
			document.getElementById('deleteElementBtn').addEventListener('click', function() {
				if(selectedElement) {
					selectedElement.parentNode.removeChild(selectedElement);
					selectedElement = null;
					document.getElementById('globalToolbar').style.display = 'none';
				}
			});
		// Table toolbar logic
		let selectedTable = null;
		function showTableToolbar(tableEl, parentDiv) {
			selectedTable = tableEl;
			const toolbar = document.getElementById('tableToolbar');
			toolbar.style.display = 'flex';
			// Position toolbar above the selected table element
			const rect = parentDiv.getBoundingClientRect();
			toolbar.style.top = (window.scrollY + rect.top - 50) + 'px';
			toolbar.style.left = (window.scrollX + rect.left + rect.width/2) + 'px';
			// Set current cell padding and border style/width
			const td = tableEl.querySelector('td');
			if(td) {
				document.getElementById('cellPaddingInput').value = parseInt(td.style.padding || td.style.paddingLeft || td.className.match(/p-(\d+)/)?.[1] || 8);
			}
			document.getElementById('borderStyleSelect').value = tableEl.style.borderStyle || 'solid';
			document.getElementById('borderWidthInput').value = parseInt(tableEl.style.borderWidth || 1);
		}
		function hideTableToolbar() {
			selectedTable = null;
			document.getElementById('tableToolbar').style.display = 'none';
		}
		// Table cell click: select table
		document.addEventListener('mousedown', function(e) {
			if (e.target.tagName === 'TD' && e.target.closest('.canvas-element')) {
				const parentDiv = e.target.closest('.canvas-element');
				const tableEl = parentDiv.querySelector('table');
				showTableToolbar(tableEl, parentDiv);
			} else if (!e.target.closest('#tableToolbar')) {
				hideTableToolbar();
			}
		});
		// Add Row
		document.getElementById('addRowBtn').addEventListener('click', function() {
			if(selectedTable) {
				const row = selectedTable.insertRow();
				for(let i=0; i<selectedTable.rows[0].cells.length; i++) {
					const cell = row.insertCell();
					cell.contentEditable = 'true';
					cell.className = 'border border-gray-400';
					cell.innerText = 'Cell';
				}
			}
		});
		// Delete Row
		document.getElementById('delRowBtn').addEventListener('click', function() {
			if(selectedTable && selectedTable.rows.length > 1) {
				selectedTable.deleteRow(selectedTable.rows.length-1);
			}
		});
		// Add Column
		document.getElementById('addColBtn').addEventListener('click', function() {
			if(selectedTable) {
				for(let r=0; r<selectedTable.rows.length; r++) {
					const cell = selectedTable.rows[r].insertCell();
					cell.contentEditable = 'true';
					cell.className = 'border border-gray-400';
					cell.innerText = 'Cell';
				}
			}
		});
		// Delete Column
		document.getElementById('delColBtn').addEventListener('click', function() {
			if(selectedTable && selectedTable.rows[0].cells.length > 1) {
				for(let r=0; r<selectedTable.rows.length; r++) {
					selectedTable.rows[r].deleteCell(selectedTable.rows[r].cells.length-1);
				}
			}
		});
		// Cell Padding
		document.getElementById('cellPaddingInput').addEventListener('input', function() {
			if(selectedTable) {
				for(const td of selectedTable.querySelectorAll('td')) {
					td.style.padding = this.value + 'px';
				}
			}
		});
		// Border Style
		document.getElementById('borderStyleSelect').addEventListener('change', function() {
			if(selectedTable) {
				selectedTable.style.borderStyle = this.value;
				for(const td of selectedTable.querySelectorAll('td')) {
					td.style.borderStyle = this.value;
				}
			}
		});
		// Border Width
		document.getElementById('borderWidthInput').addEventListener('input', function() {
			if(selectedTable) {
				selectedTable.style.borderWidth = this.value + 'px';
				for(const td of selectedTable.querySelectorAll('td')) {
					td.style.borderWidth = this.value + 'px';
				}
			}
		});
		// Border Color
		document.getElementById('borderColorPicker').addEventListener('input', function() {
			if(selectedTable) {
				selectedTable.style.borderColor = this.value;
				for(const td of selectedTable.querySelectorAll('td')) {
					td.style.borderColor = this.value;
				}
			}
		});
		document.getElementById('borderColorPreset').addEventListener('change', function() {
			if(selectedTable) {
				selectedTable.style.borderColor = this.value;
				for(const td of selectedTable.querySelectorAll('td')) {
					td.style.borderColor = this.value;
				}
			}
		});
		// Cell Text Color
		document.getElementById('cellTextColorPicker').addEventListener('input', function() {
			if(selectedTable) {
				for(const td of selectedTable.querySelectorAll('td')) {
					td.style.color = this.value;
				}
			}
		});
		document.getElementById('cellTextColorPreset').addEventListener('change', function() {
			if(selectedTable) {
				for(const td of selectedTable.querySelectorAll('td')) {
					td.style.color = this.value;
				}
			}
		});
	const builder = this;
	let selectedElement = null;
	window.selectCanvasElement = function(el) {
		selectedElement = el;
		const toolbar = document.getElementById('globalToolbar');
		toolbar.style.display = 'flex';
		// Show font controls if text, image controls always
		const editable = el.querySelector('[contenteditable]');
		if(editable) {
			document.getElementById('fontControls').style.display = 'flex';
			document.getElementById('imageControls').style.display = 'flex';
			document.getElementById('fontFamilySelect').value = editable.style.fontFamily || 'Arial';
			document.getElementById('fontSizeSelect').value = (editable.style.fontSize||'16px').replace('px','');
		} else {
			document.getElementById('fontControls').style.display = 'none';
			document.getElementById('imageControls').style.display = 'flex';
		}
		document.getElementById('imageOpacityRange').value = el.style.opacity || 1;
		// Sync image filter sliders
		var img = el.querySelector('img');
		if(img) {
			var f = img.style.filter || '';
			var bMatch = f.match(/brightness\((\d+)%\)/);
			var cMatch = f.match(/contrast\((\d+)%\)/);
			var sMatch = f.match(/saturate\((\d+)%\)/);
			document.getElementById('imgBrightnessRange').value = bMatch ? bMatch[1] : 100;
			document.getElementById('imgContrastRange').value = cMatch ? cMatch[1] : 100;
			document.getElementById('imgSaturationRange').value = sMatch ? sMatch[1] : 100;
		} else {
			document.getElementById('imgBrightnessRange').value = 100;
			document.getElementById('imgContrastRange').value = 100;
			document.getElementById('imgSaturationRange').value = 100;
		}
	}
	function clearSelectedElement() {
		selectedElement = null;
		document.getElementById('globalToolbar').style.display = 'none';
	}
	document.addEventListener('mousedown', function(e) {
		if (!e.target.closest('.canvas-element') && !e.target.closest('#globalToolbar')) {
			clearSelectedElement();
		}
	});
	document.getElementById('fontFamilySelect').addEventListener('change', function() {
		if(selectedElement) {
			const editable = selectedElement.querySelector('[contenteditable]');
			if(editable) editable.style.fontFamily = this.value;
		}
	});
	document.getElementById('fontSizeSelect').addEventListener('change', function() {
		if(selectedElement) {
			const editable = selectedElement.querySelector('[contenteditable]');
			if(editable) editable.style.fontSize = this.value + 'px';
		}
	});
	document.getElementById('boldBtn').addEventListener('click', function() {
		if(selectedElement) {
			const editable = selectedElement.querySelector('[contenteditable]');
			if(editable) {
				editable.focus();
				document.execCommand('bold');
			}
		}
	});
	document.getElementById('italicBtn').addEventListener('click', function() {
		if(selectedElement) {
			const editable = selectedElement.querySelector('[contenteditable]');
			if(editable) {
				editable.focus();
				document.execCommand('italic');
			}
		}
	});

	// Text alignment buttons
	['Left','Center','Right','Justify'].forEach(function(align) {
		document.getElementById('align' + align + 'Btn').addEventListener('click', function() {
			if(selectedElement) {
				const editable = selectedElement.querySelector('[contenteditable]');
				if(editable) {
					editable.focus();
					document.execCommand('justify' + align);
				}
			}
		});
	});

	// Text color picker
	function setTextColor(color) {
		if(selectedElement) {
			const editable = selectedElement.querySelector('[contenteditable]');
			if(editable) {
				editable.focus();
				// Try both styleWithCSS and without for best browser support
				try { document.execCommand('styleWithCSS', false, true); } catch(e) {}
				document.execCommand('foreColor', false, color);
			}
		}
	}
	document.getElementById('textColorPicker').addEventListener('input', function() {
		setTextColor(this.value);
	});
	document.getElementById('textColorPreset').addEventListener('change', function() {
		setTextColor(this.value);
	});
	// Highlight color picker
	document.getElementById('highlightColorPicker').addEventListener('input', function() {
		if(selectedElement) {
			const editable = selectedElement.querySelector('[contenteditable]');
			if(editable) {
				document.execCommand('styleWithCSS', false, true);
				editable.focus();
				document.execCommand('hiliteColor', false, this.value);
			}
		}
	});
	document.getElementById('highlightColorPreset').addEventListener('change', function() {
		if(selectedElement) {
			const editable = selectedElement.querySelector('[contenteditable]');
			if(editable) {
				document.execCommand('styleWithCSS', false, true);
				editable.focus();
				document.execCommand('hiliteColor', false, this.value);
			}
		}
	});
	document.getElementById('bringForwardBtn').addEventListener('click', function() {
		if(selectedElement) builder.bringToFront(selectedElement);
	});
	document.getElementById('sendBackBtn').addEventListener('click', function() {
		if(selectedElement) builder.sendToBack(selectedElement);
	});
	document.getElementById('imageOpacityRange').addEventListener('input', function() {
		if(selectedElement) builder.setOpacity(selectedElement, this.value);
	});

	// Image filter sliders (brightness, contrast, saturation)
	function applyImageFilters() {
		if(!selectedElement) return;
		const img = selectedElement.querySelector('img');
		if(!img) return;
		const b = document.getElementById('imgBrightnessRange').value;
		const c = document.getElementById('imgContrastRange').value;
		const s = document.getElementById('imgSaturationRange').value;
		img.style.filter = 'brightness(' + b + '%) contrast(' + c + '%) saturate(' + s + '%)';
	}
	document.getElementById('imgBrightnessRange').addEventListener('input', applyImageFilters);
	document.getElementById('imgContrastRange').addEventListener('input', applyImageFilters);
	document.getElementById('imgSaturationRange').addEventListener('input', applyImageFilters);
}

// Export to PDF logic moved from index.html
exportPDF() {
	const canvasDiv = this.canvas;
	document.activeElement.blur();
	// Hide resize handles and outlines for export
	const handles = this.canvas.querySelectorAll('.resize-handle');
	const prevHandleDisplay = [];
	handles.forEach(h => {
		prevHandleDisplay.push(h.style.display);
		h.style.display = 'none';
	});
	// Remove blue outlines
	const prevBoxShadows = [];
	this.canvas.querySelectorAll('.canvas-element').forEach(el => {
		prevBoxShadows.push(el.style.boxShadow);
		el.style.boxShadow = '';
	});

	// Fix image aspect ratio for html2canvas (it ignores object-fit: contain)
	// Temporarily resize each image container to match the actual displayed image size
	const imgFixups = [];
	this.canvas.querySelectorAll('.canvas-element img').forEach(img => {
		const wrapper = img.closest('.canvas-element');
		const containerW = wrapper.offsetWidth;
		const containerH = wrapper.offsetHeight;
		const natW = img.naturalWidth;
		const natH = img.naturalHeight;
		if(!natW || !natH) return;
		// Calculate the size object-fit: contain would render
		const scale = Math.min(containerW / natW, containerH / natH);
		const displayW = natW * scale;
		const displayH = natH * scale;
		// Save originals
		imgFixups.push({
			wrapper,
			img,
			origWrapperW: wrapper.style.width,
			origWrapperH: wrapper.style.height,
			origImgStyle: img.getAttribute('style')
		});
		// Resize wrapper to match displayed image, keep it centered at same position
		const offsetX = (containerW - displayW) / 2;
		const offsetY = (containerH - displayH) / 2;
		wrapper.style.left = (parseFloat(wrapper.style.left) + offsetX) + 'px';
		wrapper.style.top = (parseFloat(wrapper.style.top) + offsetY) + 'px';
		wrapper.style.width = displayW + 'px';
		wrapper.style.height = displayH + 'px';
		// Remove object-fit so html2canvas renders at full container size (which now matches)
		img.style.objectFit = 'fill';
		// Store position offsets for restore
		imgFixups[imgFixups.length - 1].offsetX = offsetX;
		imgFixups[imgFixups.length - 1].offsetY = offsetY;
	});

	window.html2canvas(canvasDiv, {
		backgroundColor: "#fff",
		scale: 2
	}).then(canvas => {
		// Restore handles and outlines
		handles.forEach((h, i) => { h.style.display = prevHandleDisplay[i]; });
		this.canvas.querySelectorAll('.canvas-element').forEach((el, i) => {
			el.style.boxShadow = prevBoxShadows[i];
		});
		// Restore image wrappers to original size/position
		imgFixups.forEach(fix => {
			fix.wrapper.style.width = fix.origWrapperW;
			fix.wrapper.style.height = fix.origWrapperH;
			fix.wrapper.style.left = (parseFloat(fix.wrapper.style.left) - fix.offsetX) + 'px';
			fix.wrapper.style.top = (parseFloat(fix.wrapper.style.top) - fix.offsetY) + 'px';
			fix.img.setAttribute('style', fix.origImgStyle);
		});
		const imgData = canvas.toDataURL("image/png");
		// Use the actual canvas pixel size for the PDF page size (1px = 0.75pt)
		const pxToPt = 0.75;
		const pdfWidth = canvas.width * pxToPt;
		const pdfHeight = canvas.height * pxToPt;
		const pdf = new window.jspdf.jsPDF({
			orientation: pdfWidth > pdfHeight ? 'landscape' : 'portrait',
			unit: "pt",
			format: [pdfWidth, pdfHeight]
		});
		pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
		pdf.save("template.pdf");
	});
}

// Export as self-contained HTML
exportHTML() {
	// Clone the canvas to avoid modifying the live DOM
	const clone = this.canvas.cloneNode(true);

	// Remove resize handles from clone
	clone.querySelectorAll('.resize-handle').forEach(h => h.remove());

	// Remove blue outlines (box-shadow) from clone
	clone.querySelectorAll('.canvas-element').forEach(el => {
		el.style.boxShadow = '';
		// Remove contenteditable from all elements in export
		el.querySelectorAll('[contenteditable]').forEach(ce => {
			ce.removeAttribute('contenteditable');
		});
		// Remove cursor:move for export
		el.style.cursor = 'default';
	});

	// Fix image aspect ratio in export (same logic as PDF export)
	clone.querySelectorAll('.canvas-element img').forEach(img => {
		const wrapper = img.closest('.canvas-element');
		// Find corresponding original wrapper to get offset dimensions
		const origWrappers = Array.from(this.canvas.querySelectorAll('.canvas-element'));
		const cloneWrappers = Array.from(clone.querySelectorAll('.canvas-element'));
		const idx = cloneWrappers.indexOf(wrapper);
		if(idx === -1) return;
		const origWrapper = origWrappers[idx];
		const containerW = origWrapper.offsetWidth;
		const containerH = origWrapper.offsetHeight;
		const natW = img.naturalWidth || parseInt(img.width) || containerW;
		const natH = img.naturalHeight || parseInt(img.height) || containerH;
		if(!natW || !natH) return;
		const scale = Math.min(containerW / natW, containerH / natH);
		const displayW = natW * scale;
		const displayH = natH * scale;
		const offsetX = (containerW - displayW) / 2;
		const offsetY = (containerH - displayH) / 2;
		wrapper.style.left = (parseFloat(wrapper.style.left) + offsetX) + 'px';
		wrapper.style.top = (parseFloat(wrapper.style.top) + offsetY) + 'px';
		wrapper.style.width = displayW + 'px';
		wrapper.style.height = displayH + 'px';
		img.style.objectFit = 'fill';
	});

	const canvasWidth = this.canvas.style.width;
	const canvasHeight = this.canvas.style.height;

	const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Exported Template</title>
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body {
	background: #f3f4f6;
	display: flex;
	justify-content: center;
	padding: 40px;
}
.canvas-page {
	position: relative;
	background: white;
	box-shadow: 0 0 10px rgba(0,0,0,0.2);
	width: ${canvasWidth};
	height: ${canvasHeight};
}
.canvas-element {
	position: absolute;
	cursor: default;
}
table { border-collapse: collapse; }
</style>
</head>
<body>
<div class="canvas-page">
${clone.innerHTML}
</div>
</body>
</html>`;

	const blob = new Blob([html], { type: 'text/html' });
	const url = URL.createObjectURL(blob);
	const a = document.createElement('a');
	a.href = url;
	a.download = 'template.html';
	a.click();
	URL.revokeObjectURL(url);
}

constructor(canvasId){

this.canvas = document.getElementById(canvasId)

this.elements = []

this.setPage("A4","portrait")

}


setPage(size,orientation){
	// All sizes in pixels at 96dpi
	var sizes = {
		A3:        {w:1123, h:1587}, // 297 x 420 mm
		A4:        {w:794,  h:1123}, // 210 x 297 mm
		A5:        {w:559,  h:794},  // 148 x 210 mm
		LETTER:    {w:816,  h:1056}, // 8.5 x 11 in
		LEGAL:     {w:816,  h:1344}, // 8.5 x 14 in
		TABLOID:   {w:1224, h:1584}, // 11 x 17 in
		EXECUTIVE: {w:696,  h:904}   // 7.25 x 10.5 in
	};
	var page = sizes[size] || sizes['A4'];
	var width = orientation === "portrait" ? page.w : page.h;
	var height = orientation === "portrait" ? page.h : page.w;
	this.canvas.style.width = width + "px";
	this.canvas.style.height = height + "px";
}


updatePageSize(){
	var size = document.getElementById("pageSize").value;
	var orientation = document.getElementById("orientation").value;
	this.setPage(size,orientation);
}

createElement(html,x=50,y=50,w=200,h=50){


	const el = document.createElement("div");
	el.className = "canvas-element";
	el.style.left = x+"px";
	el.style.top = y+"px";
	el.style.width = w+"px";
	el.style.height = h+"px";
	el.innerHTML = html;
	const handle = document.createElement("div");
	handle.className = "resize-handle";
	el.appendChild(handle);
	this.canvas.appendChild(el);
	this.makeDraggable(el);
	this.makeResizable(el,handle);
	// Enable selection for all elements
	el.addEventListener('mousedown', evt => {
		if(evt.target.classList.contains('resize-handle')) return;
		window.selectCanvasElement(el);
	});
	this.elements.push(el);
	return el;

}

addHeading(){
	const el = this.createElement(`<h1 class="text-2xl font-bold" contenteditable="true">Heading</h1>`);
	this.makeEditable(el);
}

addParagraph(){
	const el = this.createElement(`<p contenteditable="true">Paragraph text here</p>`);
	this.makeEditable(el);
}
// Make text editable and resizable
makeEditable(el){
	el.addEventListener('mousedown', e => {
		if(e.target.classList.contains('resize-handle')) return;
		const editable = el.querySelector('[contenteditable]');
		if(editable) {
			editable.focus();
			window.selectTextElement(el);
		}
	});
	const editable = el.querySelector('[contenteditable]');
	if(editable) {
		editable.addEventListener('focus', ()=>{
			el.style.boxShadow = '0 0 0 2px #2563eb';
			window.selectTextElement(el);
		});
		editable.addEventListener('blur', ()=>{
			el.style.boxShadow = '';
		});
	}
}

// Add font toolbar for text elements
// Removed per-element toolbar. Now using global toolbar in index.html

addTable(){
	// Default to 2x2 if not specified
	let rows = arguments[0] || 2;
	let cols = arguments[1] || 2;
	let tableHtml = `<table contenteditable="false" class="border border-gray-400 w-full" style="border-collapse:collapse;">`;
	for(let r=0; r<rows; r++) {
		tableHtml += '<tr>';
		for(let c=0; c<cols; c++) {
			tableHtml += `<td class="border border-gray-400 p-2" contenteditable="true">Cell</td>`;
		}
		tableHtml += '</tr>';
	}
	tableHtml += '</table>';
	const el = this.createElement(tableHtml, 50, 50, 300, 100);
	// Enable selection for toolbar
	// (future: add table toolbar logic here)
	// Table is editable by default (cells are contenteditable)
}

addImage(file){
	const reader = new FileReader();
	reader.onload = e=>{
		// Use only object-fit: contain and explicit width/height, no w-full/h-full
		const el = this.createElement(`<img src="${e.target.result}" style="width:100%;height:100%;display:block;object-fit:contain;pointer-events:none;"/>`,50,50,200,200);
		// Selection handled globally
	};
	reader.readAsDataURL(file);
}

makeDraggable(el){

let offsetX,offsetY,isDragging=false

el.addEventListener("mousedown",(e)=>{

if(e.target.classList.contains("resize-handle")) return

isDragging = true

offsetX = e.offsetX
offsetY = e.offsetY

})

document.addEventListener("mousemove",(e)=>{

if(!isDragging) return

el.style.left = (e.pageX - this.canvas.offsetLeft - offsetX)+"px"
el.style.top = (e.pageY - this.canvas.offsetTop - offsetY)+"px"

})

document.addEventListener("mouseup",()=>{

isDragging=false

})

}

makeResizable(el,handle){

let resizing=false

handle.addEventListener("mousedown",(e)=>{

resizing=true
e.stopPropagation()

})

document.addEventListener("mousemove",(e)=>{

if(!resizing) return

const rect = el.getBoundingClientRect()

el.style.width = e.pageX - rect.left + "px"
el.style.height = e.pageY - rect.top + "px"

})

document.addEventListener("mouseup",()=>{

resizing=false

})

}

bringToFront(el){

	// Move element one step forward among siblings
	const siblings = Array.from(this.canvas.children).filter(e => e.classList.contains('canvas-element'));
	const idx = siblings.indexOf(el);
	if(idx < siblings.length - 1) {
		this.canvas.insertBefore(siblings[idx+1], el);
	}
}

sendToBack(el){

	// Move element one step back among siblings, but never behind the first
	const siblings = Array.from(this.canvas.children).filter(e => e.classList.contains('canvas-element'));
	const idx = siblings.indexOf(el);
	if(idx > 0) {
		this.canvas.insertBefore(el, siblings[idx-1]);
	}
}

setOpacity(el,value){

	el.style.opacity = value;
}

setColor(el,color){

el.style.color = color

}

}