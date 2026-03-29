(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.Asset2 = function() {
	this.initialize(img.Asset2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,969,381);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.needle_mc = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#0D0D0D").ss(2.5).p("ACPirQBHA7AJBcQAIBcg7BHQg7BHhcAJQhbAIhHg7QhIg7gIhcQgJhbA7hIQA7hHBcgJQBbgIBIA7g");
	this.shape.setTransform(14.6924,154.9888,0.5302,0.5302);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#40403F").s().p("AiNCsQhIg7gIhcQgJhbA7hIQA7hHBcgJQBbgIBIA7QBHA7AJBcQAIBcg7BHQg7BHhcAJIgWABQhOAAg+g0g");
	this.shape_1.setTransform(14.6924,154.9888,0.5302,0.5302);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#0D0D0D").ss(2.5).p("AhVqwQAEhNAKg6QAqgDBKgEIBLAFQABAXABAtQACApgBAcQgBAdAJAVQAJAXAVATQAmAfANAuQALAngFA0QgBABgSA0QgVA9gWAjIgEBVQAKBbARC2QABAJATCOQAtD2AMA+QAIAogGAYQgHAeggAXQglAdgyAtQgcAag4A1QgXAWgVABQgVABgYgXQhDhBh5hqQgYgWgFgdQgEgWAHglQBUnTAvjoQALg5gIguQgIgxgfgtQgog6AZhdQADgBAuhRQAuhRACgB");
	this.shape_2.setTransform(13.743,179.6176,0.5302,0.5302);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#40403F").s().p("AgpMpQhDhBh5hqQgYgWgFgdQgEgWAHglQBUnTAvjoQALg5gIguQgIgxgfgtQgog6AZhdQADgBAuhRQAuhRACgBIgHgFQAEhNAKg6QAqgDBKgEIBLAFIACBEQACApgBAcQgBAdAJAVQAJAXAVATQAmAfANAuQALAngFA0QgBABgSA0QgVA9gWAjIgEBVQAKBbARC2IAUCXQAtD2AMA+QAIAogGAYQgHAeggAXQglAdgyAtIhUBPQgXAWgVABIgCAAQgUAAgXgWg");
	this.shape_3.setTransform(13.743,179.6182,0.5302,0.5302);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#0D0D0D").ss(2.5).p("ABqO0QgCAVABAoQAAAsgBAUQABBBgCCEIhQgCQgqABhJADQgKgQgGgRQADivAAhUIAEnwQAEiyAAgoQADjIAHmHQACjKABhlQACizAIh6QAEhDAXhjQAchvAMg6QAEADAMAHQAFADABACQAvCRAVBnQAdCIgDB6QgEEIAAF/QAADXABG0QgDC1ABAeQAAAUAABHQAAA4ACAjg");
	this.shape_4.setTransform(15.0048,67.0795,0.5302,0.5302);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#D3D8D1").s().p("AhsTUIADkEIAEnwIAEjaIAKpPIADkvQACizAIh6QAEhDAXhjQAchvAMg5IAQAJQAFAEABABQAvCRAVBnQAdCIgDB6QgEEJAAF+IABKMQgDC0ABAeIAABbQAAA4ACAjQgCAVABAoIgBBAQABBBgCCEIhQgCIhzAEQgKgQgGgQg");
	this.shape_5.setTransform(15.0058,67.2734,0.5302,0.5302);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.needle_mc, new cjs.Rectangle(-8.6,-3.4,41.300000000000004,228.8), null);


(lib.ClipGroup_44 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AgfAUIAAgnIA+AAIAAAng");
	mask.setTransform(3.15,2);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AAUAHQgLgGgNADIgGABQAGgEAAgGQAAgEgHgEQgGgFgGAAIgIABIAJgCQAKAAAHAFIABABIACAGIABAEIgBADIAHgCQAEAAAHACQAGABADAEQAFAFAAAEIABAGQgDgIgIgFg");
	this.shape.setTransform(3.15,2);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_44, new cjs.Rectangle(0,0,6.3,4), null);


(lib.ClipGroup_43 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AixAiIAAhDIFjAAIAABDg");
	mask.setTransform(17.8,3.375);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AgKAfIgMgGIgLAFQgSAFgSgHQgFgBgFgEIgUADQgcACgTgGQgMgEgJgIQgJgIgBgHQgBgIAGgGQgCAFABAFQABAMANAJQAKAGAQADQARACAPgDQALgCAIgEQAJALAQABQASABARgKIADgBIAFAEQADADAGACQALADAOgBQAXgCAOgKIAGgFIADAEQADADAGAAQAJAAAKgIQAEAHAUgBQAXgDAJgKQAHgHgCgLQADABAGgBQAMgDgBgNIAAgBIABACQAFAJgFAGQgFAGgIAAQAAAHgEAEQgLARgiACQgOABgGgDIgCgBIgFAEQgFAEgHgBQgFAAgEgEIgBgBQgHAEgMAEQgOAEgKACIgPABQgKAAgHgDg");
	this.shape.setTransform(17.7989,3.385);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_43, new cjs.Rectangle(0,0,35.6,6.8), null);


(lib.ClipGroup_42 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AixBAIAAh/IFjAAIAAB/g");
	mask.setTransform(17.8,6.4);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AgKA+IgMgHIgLAFQgSAGgSgIIgKgFIgUAEQgcACgTgGQgMgEgJgIQgJgIgBgIQgCgQAVgJQAJgFAKgBIAHgBQACgDAHgGIANgJQAKgGAOABIAMADQABgFAFgGQAOgOAXgCQALgBAMACQAagOAiAFQASADAKAHQAHAEAEAIQAIABAJAFQAEADACADIAGABIANACQAQADAKAGQANAGAEAJQAFAIgFAHQgFAGgIAAQAAAHgEAFQgLAQgiACQgOABgGgCIgCgCIgFAEQgFAEgHgBQgFAAgEgEIgBgBQgHAFgMAEQgOAEgKABIgPABQgKAAgHgCgAAAALQACAIgCAHQgDAKAAADQACAKAOADQANADAQgGQAHgDAEgDIAJgJQAEgHACgGQAAAHgDAIIAAACQALAFAKgFQAJgEADgLIACAEQADAHALADQAVAEAKgPQAGgJgGgIQgBAAAAAAQgBAAAAAAQAAAAAAAAQgBAAAAABQAAADgGAFIgGADQAGgIgBgGQAAgGgGgHQAIACACAIIABAAIABAAQAEAAABgDQACgBgCgDQgCgFgHgIIgGgEIgHgDQgLgBgKAEIgBAAQgCgHgFgDQgGgEgIACQgBgIgFgFQgGgGgKgCQgFgCgNgBQgNgBgJAEQgMAEgGALIAAACIABAAQAGgDAKAGIgMAAQgBAAAAABQgBAAAAAAQAAABAAAAQABAAAAABQAKAEACANQACALgFAJQgCAFgEAEIgGgHIgBAAQgBAAAAAAQAAAAAAAAQAAAAAAABQAAAAAAABgAhUAiIgBABIABABQARAFAJACQAPACAMgDQAOgEAGgHQAIgJgDgLQgBgHgHgEQAOgBAEAHIACABIABgBQAAgLgHgIQgFgHgKgBQADgDAAgDQAAgDgCgEQgFgGgKgDQgIgCgKAEQgLADgGAHQgGAGgBAJIgBgBIAAgBQgBgEgFgDQgBAAgBgBQAAAAgBAAQAAAAgBAAQAAAAgBAAQgEgBgDABQgOABgLAIQgHAGgEAJIACACQAHgDAGAEQgHgCgGADQgHAEgCAMIAAAGQgGgMAKgHIAAgCQgCgDgHAAQgFgBgGABQgPAGAAAMQAAAKALAIQAJAGALABQANACAIgGIABgBIgBgBQgDgBgCgDQgCgDABgDQAIAHALAAQAKABALgFg");
	this.shape.setTransform(17.7979,6.3942);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_42, new cjs.Rectangle(0,0,35.6,12.8), null);


(lib.ClipGroup_41 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AgoAaIAAgzIBRAAIAAAzg");
	mask.setTransform(4.1,2.6);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AAaAJQgPgHgRADIgGACQAGgGAAgHQAAgGgJgGQgGgDgJgCIgJAAIgBAAQAEgCAHAAQANAAAIAHIACABIAEAHQABADgBAEIAAADQADgCAFAAQAIgBAHADQAHACAFAFQAFAFABAGIACAIQgFgMgKgFg");
	this.shape.setTransform(4.1,2.6);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_41, new cjs.Rectangle(0,0,8.2,5.2), null);


(lib.ClipGroup_40 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AjmAsIAAhXIHNAAIAABXg");
	mask.setTransform(23.1,4.4);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AgOApQgHgDgIgGQgFAEgJADQgXAGgYgJQgGgCgHgEQgJACgRACQgkADgZgIQgQgFgLgKQgLgLgCgJQgBgKAHgJQgCAGABAHQACARAQALQAMAHAWAEQAWAEATgFQAMgCANgGQALAPAWABQAYACAVgNIAEgDIAGAGQAEAEAIACQANAEAUgBQAfgDARgMIAIgHIAEAGQAEADAHAAQAMAAAMgKQAGAKAagDQAcgDANgNQAJgJgCgOQAGABAFgBQAHgCAFgGQAEgGgBgIIAAgBIABADQAGALgHAJQgFAHgLABQAAAHgFAHQgPAVgrADQgSABgIgDIgDgCIgGAFQgHAFgIgBQgHAAgFgFIgCgBQgKAGgPAFQgNAEgSADIgTABQgMAAgLgDg");
	this.shape.setTransform(23.1135,4.3931);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_40, new cjs.Rectangle(0.1,0,46.1,8.8), null);


(lib.ClipGroup_39 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AjmBTIAAilIHNAAIAAClg");
	mask.setTransform(23.1,8.3);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AgOBQQgHgDgIgGQgFAEgJADQgXAGgYgJQgGgCgHgEQgJACgRACQgkADgZgIQgQgFgLgKQgLgLgCgKQgCgUAbgNQALgFANgDIAJAAIALgMIASgMQANgIASACIAPADQACgHAGgGQASgTAegCQAQgCAOADQAigSAtAHQAXADANAJQAJAGAEAKQANABAKAHQAGADABAFIAIAAIARADQAWAFAMAGQARAJAFAMQAGAKgHAJQgFAHgLABQAAAHgFAIQgPAVgrADQgSABgIgDIgDgCIgGAGQgIAEgHgBQgHAAgFgFIgCgBQgKAGgPAFQgNAEgSADIgTABQgMAAgLgDgAAAAMIAAACQACAKgCAKQgEAMAAAEQABANAUAEQASAEAUgIQAHgCAHgFQAHgHAEgFQAFgIADgJQAAAKgFAKIABACQAOAHANgHQANgGADgNIACAFQAFAKAOACQAcAFAMgSQAIgMgJgKQAAAAgBgBQAAAAAAAAQgBAAAAABQAAAAgBABQgBAFgHAFIgHAEQAHgLgBgHQAAgJgIgJQAKADADALIACABQAGgBABgDQACgCgCgFQgCgGgKgKIgHgGQgFgCgEgBQgOgCgOAGIgBAAQgBgIgIgFQgIgFgLACQgCgLgGgGQgGgHgOgDQgKgDgOgBQgQgBgMAEQgQAHgHAOIAAACQAAAAAAAAQABAAAAAAQAAAAAAAAQABAAAAAAQAGgFAOAJQgJgBgHABIgBACQAAAAAAAAQAAAAAAABQAAAAAAAAQABAAAAAAQANAGACAQQADAOgHANQgDAGgEAFQgDgEgGgEIgBgBIgBABgAhtArIgBACIABABQAVAHANACQATADAPgEQATgGAHgJQAKgKgDgOQgCgKgIgFQAQgBAIAJIABABIABgCQABgPgJgKQgGgIgOgCQAEgDAAgEQAAgEgDgFQgGgJgNgDQgLgDgNAFQgOAEgIAJQgIAIgBAMIgBgBIAAgBQgBgGgHgEQgEgCgCABQgEgCgGABQgSACgNALQgJAHgFAMIAAACIACAAQAIgDAIAFQgIgCgIADQgKAGgCAPIAAAIQgDgHABgGQABgHAGgFQAAAAAAAAQABgBAAAAQAAAAAAAAQAAgBgBAAQgDgEgIgBQgJgBgFACQgJADgFAGQgGAHAAAIQAAAMAOAKQALAIAPACQASACAKgIIABgBIgBgBQgJgCAAgMQALAJAOABQAOABAOgGIABgBQgEAEgFABg");
	this.shape.setTransform(23.1156,8.2818);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_39, new cjs.Rectangle(0.1,0,46.1,16.6), null);


(lib.ClipGroup_38 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AiiA7IAAh1IFFAAIAAB1g");
	mask.setTransform(16.275,5.875);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AhNA5QgLgBgKgFIgOACQgUADgNgEQgSgGABgLQACgMARgIQAJgEALAAIAAgBQADgKANgIQALgHANgCQANgCARADIAJABIAAAAQACgEAFgCQAEgCAFAAIABgFQADgGAEgGQAKgLANgEQANgFAQADQARADAMAJQAGAEAEAJQAXgCANANQAEADACAFIADAAQALgBAJADQAYAJACAQQADASgXAJQgRAGgSABQgLAAgFgCIgFACQgeAMgggDQgSgBgNgHIgHgDIgKAFQgQAIgTAAQgJAAgJgCgAheAoQAAAFAIADIAMADIAMACQAeACAVgOIADgCQAIAGARAAQAXABARgNIAJgHIgJAMQAAAAAAABQAAAAAAAAQAAABAAAAQABAAAAAAQADADAKgBIAOgCQAKgDAFgHIAAADQABAFAGABQAKACAOgGQAOgGAAgNQgBgPgRgGQgKgDgMABQgGgKgIgEQgNgGgLADIgCABQgHgPgEgDQgJgHgNgDQgXgEgQAPQgHAGgFAMQAAABAAAAQAAAAAAABQAAAAAAAAQAAAAABAAQAFAAAFAFQAFAEABAGQgKgLgMACQgRABgKAOIgGAOQgCgFACgHQADgFAFgDQABAAAAAAQAAAAAAgBQAAAAAAAAQAAAAAAgBQgEgFgJgCIgTABQgWAEgJAMQgGAIABALQgFgDgKABQgMACgDAHQgBAFADAEQADADAFACQALADAPgDQAIAAAIgEg");
	this.shape.setTransform(16.2598,5.8585);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_38, new cjs.Rectangle(0,0,32.5,11.8), null);


(lib.ClipGroup_37 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AiiAhIAAhBIFFAAIAABBg");
	mask.setTransform(16.275,3.325);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AhNAgQgLgCgKgFIgOADQgUADgNgFQgSgGABgLQABgJAOgIIgBAFQAAAMAVACQAJABAHgCQABgBABAAQAAAAAAgBQAAAAAAAAQAAgBgBAAQgEgFADgLQABAFADADQAEAEAHACQAOAEASgFIAKgCQgGAGgPADIgBABIABACQANAJAUgEQAQgEAPgLIAFgEIAAACQABAEAFADQADACAKABQAaACAagXIANgPIgGASQAAAAAAABQAAAAAAAAQAAAAABABQAAAAAAAAQAHgBAGgJIgHAMIAAACQAHADALgCQAJgBALgGQAJgFAJgIQAHgIACgFQAQAIACANQADARgXAJQgRAGgSABQgLAAgFgBIgFACQgeAMgggDQgSgCgNgGIgHgDIgKAFQgQAHgTAAQgJAAgJgBg");
	this.shape.setTransform(16.2598,3.3281);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_37, new cjs.Rectangle(0,0,32.5,6.7), null);


(lib.ClipGroup_36 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ag4AMIAAgXIBxAAIAAAXg");
	mask.setTransform(5.7,1.2);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AAIALQgLgCgFgHIgWACIgTgBIgHgCIADABQAJABAIAAIANgBQAKgBADgDIAAgBQgDgDgCgFQADAEAGAEQAGADAHACIANADIAKAAIAKgBQAJgBAIgDIgJAFQgJAEgJACIgMABIgDAAIgHgBg");
	this.shape.setTransform(5.7,1.2083);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_36, new cjs.Rectangle(0,0,11.4,2.4), null);


(lib.ClipGroup_35 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhgAMIAAgXIDBAAIAAAXg");
	mask.setTransform(9.7,1.15);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AAQALQgPgBgLgEIgBgBIgpACIgsgCQAPAAAUgBIAjgEQAIgBABgBIgBgBQgEgDgDgFQAMAJAPADQAVAGAWgDQAJgBAIgDQAHgBACgFQADAEAGACIARAGIgTgDIgDABQgOAGgSABIgQAAIgLAAg");
	this.shape.setTransform(9.7,1.15);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_35, new cjs.Rectangle(0,0,19.4,2.3), null);


(lib.ClipGroup_34 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AkWB9IAAj5IItAAIAAD5g");
	mask.setTransform(27.925,12.45);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("ACpB8IgngDQgNgBgYgEQgLgCgLgDIgDACQgNAFgSACQgSABgJgBQgOgBgMgFIgCgBIgoADQgfAAgcgEIgdgEIgLgCQgLAGgLABIgMABIgKAAQgMgDgFgHIgVADIgTgBIgJgDQgFgCgCgCQgEgDAAgEQAAgDABgEIAGgGIAAgBQgEgGADgGQAEgIAGgBQAEgBADABQgCgIAAgJQABgRAFgKQAIgPARgDQAGgBAJACIACAAQgCgGABgGQACgGAGgFQAHgEAHACIABAAIgCgEQgBgGABgHQABgHACgEQAGgKAKgEIAEgBIgBAAQgDgIADgHQAEgLAJgBQAGgBAHAEQADgIAIgHQAHgHAJgDQAJgDAKAAQAJABALAGQALAGAFAKQAGALAAALQABALgHAKIAAABIAFAAQAHADAAAGIAFgDQAKgEAMAEQAOAEAEAOQABgPAMgJQANgIAQADQAQADAHAOQAHAOgIASIgBACIALAFQAKAGADAJIABACQAEgGAFgEQAJgGAPAAQAOgBALAGQAMAGABAMQABAKgHAHQAHgCAGAEQAHAEgBAHQAMgNAVACQARABAQALQAQAJAFALIAKABQAGABAEAEQADADgBAIQgCANgLAJQgIAFgRAFQgaAHgkAAIgKgBgAB1BhIANAHQAHAEAGABQALADARACQAPACAOAAQAWgBAUgHIAPgIQAHgFABgGQAAgEgCgEQgEgEgEgBQgFgBgFACIgJAGIAEgHQAEgEAEAAIAAAAQgGgLgMgHQgXgPgWAHQgGABgEADQgGAEAAADQgBAFABAKIgCAHIgCAEQACgJgBgHQAAgIgFgIQgEgHgIgEQgKgGgLABIACgBQAIgCAIADIAAAAIACgDQACgGAAgFQgCgFgEgFQgIgHgLgCQgLgBgKADQgNAFgDAJIAAANQAAAIgCAEQgBgMgCgFQgCgKgEgGQgFgHgIgFQgHgGgIgCQgIgCgHABQAGgDAFAAQAIAAAFACIABAAIAAgDQACgPgIgMQgJgMgOgBQgHAAgGADQgGAEgDAEQgFAHgDARIgDALIAAgFQgBgKgDgGQgDgHgIgFQgHgFgKgBQgFAAgEACQgFADgDADIAAABQADACABADQACAFgCAGIgEAJIAAgOQgBgHgDgGQgDgGgGgFQgEgEgHgCQgEgCgFABIACgBQAGgDADAAQAGgBADACIABAAQAEgFABgIQABgPgGgLQgIgMgOgEIAAAAQgJgDgKADQgLAEgHAIQgHAJAAALIAAABQAHAAAEAEIgGACQgGACgEAKQgDAGAAAKIgBgEQgEgMAKgIIAAgBQgHgGgFgBQgCgBgDABQgDABgCACQgDADgBAHIABAGQgJAAgHAHQgEAGAAAGIAAAMIAAAAQAFgCAGACIAJACIgIACQgFACgCACIgFAIQgBAEABAGIAAAJQgIgJAGgKIAAgBQgIgBgFADQgEACgDAFQgCAFAAAFQAAAGACAFQACAGAEACIAAAAIAGgGIgCAFQgBAFACADIABABQAEgEAHABIACABQgJAFgEALQgDALAEAMQAEAMAKAGQAGACAGABQAIAAAFgCQADgCABgDQABgCgBgGIgBgKIABgHQAAAKAEAFQAAABAAAAQAAAAAAAAQABAAAAAAQAAgBAAAAIAAgHIACgJQgBALAEALQADAHAEAEQADAEAIAFQAPAHATAAQAUgBAMgJQAAAAABAAQAAAAAAAAQAAAAAAAAQgBAAAAgBQgEAAgGgDQgMgGgFgGQgEgEgCgEIAAgCQADAFAHAFQAJAGAJACQALADAIgBQAKgBAIgFQAGgFADgHIAAAEQAAAFgCAGQgDAGgFACQgBAAAAABQAAAAAAAAQAAAAAAAAQAAAAABAAIABACQAHAGALAEQALADAKAAQAMAAAJgDIAKgEQAGgDAAgDQAAgDgCgDIgCgHIAAgDIAFAIQAGAHAHAFQALAGAGACQAKADAJABQAIAAAKgBIAAgBIgHgHQgHgGgEgHgAkDBFQgFACgBAHQgBAGADAFQAEAIAJACQALABAEgHQADgEgBgEIgBgDIgBgCQgBgEgFgEQgGgEgGAAIgGABgAjvANQgIAHgBAMQgCAIADAKQACAKAHAFQAIAGALgCQAJgCAHgJQAGgIAAgKQAAgFgCgFIgDgHQgIgJgGgEQgFgCgEAAIAAAAIgDAAQgGAAgFAFg");
	this.shape.setTransform(27.9313,12.4527);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_34, new cjs.Rectangle(0.1,0,55.699999999999996,24.9), null);


(lib.ClipGroup_33 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AguAgIAAg/IBcAAIAAA/g");
	mask.setTransform(4.65,3.225);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AgSAUQgBgIgDgEQgEgFgEgDQgHgDgJAAIAJgBQAGAAAFADIAFADQABAAAEgBIAEgBIACAAQABAAABABQAAAAABgBQAAAAAAAAQABAAAAAAIABgEIgBgFIgCgIQgEgIgJgEIgHgCIADAAQAGAAAHAEQAFADAEAFQAEAFAAAGIAAALIABAAQADAAADADIAAAAIAHAAIACAAIACABIALgCQAFgBAEABIAHACIgIgBQgRABgGAPIABgHIAAgBQgEgBgDACQgDADgBAHIAAgBQgDgIgEgFQgHgFgIgBIAAABQACADAAADQACALgFAJIAAgMg");
	this.shape.setTransform(4.65,3.225);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_33, new cjs.Rectangle(0,0,9.3,6.5), null);


(lib.ClipGroup_32 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ag3AfIAAg9IBvAAIAAA9g");
	mask.setTransform(5.6,3.05);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AAMAeQABgLgBgFQgCgIgIgEQgIgEgKABQgLABgHAHIgBABIACgDQADgEAGgDIAAgBQgDgDgIAAQgLAAgJAJIAAgBQAFgNANgDQAFgCAGABQAGAAACAEIABAAQAEgCAKACQAHADADgCQACAAACgDQACgDgBgDQACgFgEgGQAHAIAAAJQgBAAABAAQAHgDAHACQAGABAFADQAFADADAFQAEADACAGIAAACIgBgCQgGgKgPgCQgGAAgGACQgGACgDAEIAAABIACAFQACAGgCAHQgBAEgCAFg");
	this.shape.setTransform(5.6,3.05);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_32, new cjs.Rectangle(0,0,11.2,6.1), null);


(lib.ClipGroup_31 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhPAQIAAgfICfAAIAAAfg");
	mask.setTransform(7.95,1.575);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AAJAPQgPgBgIgLIgeAFQgSABgIgBIgHgBQAMABAMgBIATgCQAMgDAFgEQAAgBAAAAQABAAAAAAQAAAAgBAAQAAAAAAAAIgHgMQAGAIAHADQAIAEAKADIAUADIAOAAIANgCQALgDANgFIgNAIQgMAGgNADIgRADIgGAAIgIgBg");
	this.shape.setTransform(8.15,1.595);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_31, new cjs.Rectangle(0.4,0,15.5,3.2), null);


(lib.ClipGroup_30 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AiHAOIAAgcIEPAAIAAAcg");
	mask.setTransform(13.6,1.45);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AAXAOQgWgBgPgFIgCgBQgUADglADQgbACgjgBQAYAAAZgEIAxgKQAJAAADgDIAAgBQgIgFgDgFQATAMAUAEQAZAGAjgGQAOgCAKgDQAKgFACgFQAEAEAJAEQAOAFAKADIgbgEIgFABQgRAIgaAEQgSADgOAAIgGgBg");
	this.shape.setTransform(13.6,1.4542);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_30, new cjs.Rectangle(0,0,27.2,2.9), null);


(lib.ClipGroup_29 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AmGCrIAAlVIMNAAIAAFVg");
	mask.setTransform(39.05,17.075);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AkZCqQgPgBgIgLIgfAFQgRABgJgBQgGAAgGgDQgGgBgFgEQgEgEgCgFQAAgEACgGQACgEAFgFIAAgBQgFgIADgKQAEgKAKgDQAEgBAFABQgDgKgBgPQAAgVAHgQQAKgXAYgFQAHgDANACIAEABQgEgIACgIQABgJAIgGQAJgIALADIABAAIgCgFQgDgIABgLQABgIADgIQAHgOAPgGIAEgBIAAgBQgFgMADgJQAFgPANgDQAIgCAKAGQAFgNAJgJQAKgKAMgFQAOgFAMAAQAOAAAPAIQAPAHAJAOQAJAPABAPQABASgIANIAAAAIAHABQAKAEABAJQACgEAFgCQANgGARAEQAJACAHAIQAHAGAEAJQAAgWAQgNQARgMAXADQAXAEALASQALAVgKAYIgCADQAJADAIAEQAMAHAHAMIACAEQADgHAIgHQANgKAUgBQAUgCAPAIQASAJACAPQACAOgJAKQAJgDAKAFQAKAFgCAJQAQgTAdABQAYACAYANQAVAMAJAQQAHgCAIABQAJACAEAFQAFAFgBAKQgCATgPANQgMAJgWAHQgpAMg7ABQgcAAgbgBIhTgKIgEACQgRAIgaAEQgWADgQgBQgVgBgQgFIgDgBQgTADglADQgkACgvgCIg5gGQgMAHgSAEIgRADIgGAAIgIgBgAlsBvQgHAEgBAKQgBAIAEAHQAHALAMABQAPACAGgKQADgGgBgFIgCgEIgBgEQgCgFgHgFQgIgGgIAAQgEAAgFACgAi9BwQAEAJAHAHQAGAGAKAFQAVAJAagBQAbgDASgMQABgBAAAAQAAAAAAgBQAAAAAAAAQgBAAAAAAIgPgEQgPgGgKgKQgGgFgCgGIgBgCQAGAIAJAFQAMAIAOACQAOADANgCQAQgCAIgHQAJgHAEgLIAAAGQAAAIgDAIQgDAIgHAEIAAABIACACQALAJAOAEQAPAEAQgBQAOgBAPgFIANgGIAGgEQADgCgBgDQAAgEgCgFIgEgIIgBgFIAIALQAKALAKAFQAJAFAPAFQALADAPABQAPAAALgDQAAAAABAAQAAAAAAAAQAAAAAAAAQAAgBgBAAIgLgJQgKgJgFgIIANAKIARAJIATAGQANADAbACQAZACAQgCQAegCAcgLQANgGAIgGQAKgIAAgIQABgGgFgFQgEgFgHgCQgIgBgGAEQgHAGgFACQACgFAEgFQAEgFAGAAIABgCQgMgPgQgJQghgTgeAMIgOAGQgHAFgBAGIABAKIAAAKIgCAKIgCAGQACgLgCgLQgCgOgGgIQgHgLgLgEQgNgHgRABIAEgBQAKgDALAEIABgBIACgEQADgKgBgGQgCgHgHgGQgLgJgQgBQgQgCgNAGQgRAHgEAMQgBAFABANQAAAOgCAEQgBgOgEgLQgEgMgGgJQgIgKgLgHQgKgHgLgDQgKgCgLACQAFgDAKgCQAKgBAIADIABAAIABgFQABgVgMgQQgOgQgTAAQgLABgIAEQgHAFgEAHQgFAKgFAXIgDAQIAAgHQgCgKgFgMQgGgKgKgGQgKgGgPAAQgHAAgGADQgGADgEAGIAAABQADABADAGQACAHgCAJQgCAHgDAFQAAgKgBgKQgCgJgEgJQgFgIgIgGQgIgGgIgDQgHgCgGACIACgCQAIgEAGgBQAIgCAEAEIABAAQAFgGABgNQABgUgKgQQgMgRgTgFIgBABQgNgDgNAEQgPAGgJANQgKAMABAQIABABQAJgBAGAGIgJADQgIAEgEANQgEAKABANIgDgFQgCgIACgIQACgHAGgGIAAgBQgLgIgGgCQgEgBgEACQgEABgDAEQgEAGAAAIIABAIQgNABgIALQgFAHgBAJQAAAIABAJQAAAAABAAQAAAAAAAAQAAABAAgBQAAAAAAAAQAHgDAJACIAMADIgLADQgGACgDAEQgEAEgDAIQgBAGABAHIACAOQgGgGgBgHQgBgIADgHIAAgBQgKgBgIAFQgGAEgDAHQgCAEAAAKQABAJACAGQADAIAGADIABAAQACgFAGgEIgDAIQgBAHADAEIABAAQAGgFAJABIAEABQgNAIgEAPQgFARAHAPQAGARAPAHQAJAEAIAAQALABAHgFQAEgDACgEQABgEgCgHIgCgGIgBgIIABgJQABANAGAHQAAAAABABQAAAAAAAAQAAAAAAgBQAAAAAAAAIAAgKQAAgGACgGQgBAQAHANgAlUAfQgLALgBARQgCANAFANQAEAOAKAGQAMAIAOgEQANgEAIgMQAJgMgBgOQAAgGgDgIIgGgJQgIgLgMgGQgGgDgGAAIAAAAIgFAAQgHAAgHAHg");
	this.shape.setTransform(39.0533,17.0929);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_29, new cjs.Rectangle(0,0,78.1,34.2), null);


(lib.ClipGroup_28 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhBAtIAAhZICDAAIAABZg");
	mask.setTransform(6.55,4.45);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AgZAbQgCgKgEgGQgFgGgHgFQgKgDgMgBIAMgBQAKAAAHAEIAHADQACABAFgCIAEgBIAEAAQAEAAABgCIABgGIgBgGIgDgLQgIgLgMgFIgLgDIAGAAQAIABAJAFQAJAEAFAGQAGAGAAAIIACAQIABABQAFgCADAGIABAAQAEgDAFACIAEAAIACABIAHgCIAIgCIANAAIALADIgMgBQgKABgKAGQgJAGgDAKIABgKIAAAAQgFgBgEACQgFAEgBAJQgFgLgGgGQgIgHgMAAIAAABQACADABAFQADAPgGANIgCgSg");
	this.shape.setTransform(6.55,4.45);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_28, new cjs.Rectangle(0,0,13.1,8.9), null);


(lib.ClipGroup_27 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhOAqIAAhUICdAAIAABUg");
	mask.setTransform(7.875,4.25);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AATAqQABgOgDgIQgEgMgKgFQgMgFgPACQgPADgJAKIgBACIACgFQAEgHAJgEIAAgBQgGgGgLACQgQACgLAMIABgCQAHgSAQgEQAIgDAHAAQAJAAADAFIABAAQAGgEAOAEQALADAEgDQADgBACgEQACgDAAgEQAAgHgFgJQAMAKgCAMQAAAAAAAAQAAABABAAQAAAAAAAAQAAAAABAAQAHgFAMACQAIACAIAEQAGAEAGAGQAFAGADAGIABAEIgCgEQgLgOgTAAQgKgBgHADQgIADgEAHIAAABIAEAIQACAGgBAKQgBAIgDAFg");
	this.shape.setTransform(7.875,4.25);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_27, new cjs.Rectangle(0,0,15.8,8.5), null);


(lib.ClipGroup_26 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AjEBHIAAiNIGJAAIAACNg");
	mask.setTransform(19.65,7.075);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AhcBGQgPgDgLgFIgRACQgYAEgQgFQgVgHABgOQABgOAVgJQAKgFAOgBIABgBQAEgNAPgJQANgIAQgCQAPgDAVADIALACIAAAAQADgFAFgCQAGgDAFAAIACgFQADgIAGgHQAKgNARgGQAQgFATADQAVAEAOALQAJAHADAIQAcgCAQAQQAEAEADAGIADgBQAPgBAJAEQAdALADATQADAVgbALQgUAIgWABQgKABgKgDIgGADQggANgrgDQgXgCgPgHIgIgEQgFADgGADQgVAJgZAAIgSgBgAhxAwQAAAGAKAEIAOAEIAPACQAjADAagRIADgDQAKAHAVAAQAcAAAVgOIAKgIIgKAOQgBAAAAAAQAAABAAAAQAAABAAAAQAAAAABABQAFADALgBIARgDQAMgEAGgHIAAADQABAGAIACQALACASgIQARgHgBgQQAAgRgVgIQgMgEgOACQgIgNgKgFQgOgHgPAEIgDABIgFgLQgDgHgFgDQgKgJgQgDQgcgFgTARQgIAIgHAOQgBABAAABQAAAAABAAQAAABAAAAQABAAAAAAQAHAAAFAGQAGAFACAHQgMgNgPABQgUADgMAQIgHASQgDgHADgIQADgGAGgEQABAAAAAAQAAAAAAgBQAAAAAAAAQAAgBAAAAQgEgHgMgBQgJgBgNABQgaAEgMAPQgHAKABANQgHgEgLACQgOACgEAKQgBAFAEAFQAEAEAGACQAMAEASgDQALgCAJgEg");
	this.shape.setTransform(19.6375,7.0783);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_26, new cjs.Rectangle(0,0,39.3,14.2), null);


(lib.ClipGroup_25 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AjEAoIAAhPIGJAAIAABPg");
	mask.setTransform(19.65,4);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AhcAnQgPgDgLgFIgRACQgYAEgQgFQgVgHABgOQABgLARgJIgBAFQAAAIAIAFQAHAEAKAAQALACAIgEQABAAAAAAQABAAAAAAQAAgBAAAAQAAgBgBgBQgGgGAFgNQACAGADADQAFAFAJADQANAEAZgFIAMgDQgIAIgRADQgBAAAAAAQAAABAAAAQgBAAAAAAQAAABAAAAIABACQARALAXgFQAUgFASgNIAGgFIAAADQACAFAFACQAFADALABQAgACAfgcQAHgGAIgLIgHAVQAAABAAAAQAAABABAAQAAABAAAAQABAAAAAAQAJgBAGgLQgBAEgHALQgBAAAAABQAAAAAAABQAAAAABAAQAAAAAAAAQAIADANgCQAMgCANgHQAOgIAIgIQAIgJACgGQAUALACAPQADAUgbALQgUAIgWABQgKABgKgDIgGADQggANgrgDQgXgCgPgHIgIgEQgFADgGADQgVAJgZAAIgSgBg");
	this.shape.setTransform(19.6375,4.0096);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_25, new cjs.Rectangle(0,0,39.3,8), null);


(lib.ClipGroup_24 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhwAtIAAhZIDhAAIAABZg");
	mask.setTransform(11.3,4.45);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AgmArQgNgCgIgFIgBAAQgSACgOgCQgSgEgCgNQgCgKAOgHQAJgDAHABQAAgFAEgDIAGgEIACgFQAHgPAYgBQAMgBAIAEIADgEQAJgIAMgBQANgBAKAGQAKAGACAJQAAAAAAABQAAAAAAAAQAAABAAAAQAAABAAAAQAPgEANAGIAHAGIAJAAQAOABAJAGQAHAEABAEQABAGgFAHQgIAKgTACIgPAAQgLAHgQAAQgIAAgGgDQgFAEgHADQgPAGgRAAQgJAAgLgCgAg5AXIABACQAEAEAKACIALABQAeABASgMQAGgEAEgFIgBACQgBAGALAEQAHACAIgBQAJgBAFgFQAEgDACgEIAAACQABAFAEABQAKACAHgIQAEgEgBgGQAAgEgFgEQgGgHgOACIgEABQgLgLgVAGQAAgGgEgHQgFgHgGgDQgHgDgJAAQgHABgIAEQgGADgDAFQgHgGgMABQgKACgJAFQgGAFgDAEQAAAAgBABQAAAAABAAQAAABAAAAQABAAAAAAQAFgBADACQgHAAgIAJQgFAHABAOIgGgLQgCgDgDAAQgFAAgEAFQgGAGAEAFQADAFAIADQALADAMgGQAHgDAGgGg");
	this.shape.setTransform(11.3048,4.4442);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_24, new cjs.Rectangle(0,0,22.6,8.9), null);


(lib.ClipGroup_23 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhvATIAAglIDfAAIAAAlg");
	mask.setTransform(11.175,1.875);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AgkARQgNgCgJgFIAAAAQgTACgOgCQgSgEgCgMQAAgGAFgGQgBAEABADQACAFAGACQAFACAFgBQABgBAAAAQABAAAAgBQAAAAgBgBQAAAAgBAAQgEgDABgEQAFAHANAAQAKAAAKgEIAGgCQgEAGgKACQAAABgBAAQAAAAAAABQAAAAAAAAQAAAAABABQALAMAaAAQAXABARgJIAIgEQAGADAMAAQAPABANgHQAJAFAOgDQAIgCAIgFIADgCIgBACQgIAJgUACIgPAAQgKAHgRAAQgIAAgFgDQgFAEgIADQgPAGgQAAQgKAAgKgCg");
	this.shape.setTransform(11.1727,1.8758);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_23, new cjs.Rectangle(0,0,22.4,3.8), null);


(lib.ClipGroup_22 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhwAtIAAhZIDhAAIAABZg");
	mask.setTransform(11.325,4.45);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AgmArQgNgCgIgFIgBAAQgTACgNgCQgSgEgCgNQgCgKANgHQAKgDAHABQAAgFAEgDIAGgEIACgFQAHgPAYgBQALgBAJAEIADgEQAJgIAMgBQANgBAKAGQAKAGACAJIAAADQAPgEAMAGIAIAGIAJAAQAOABAJAGQAHAEABAEQABAGgFAHQgIAKgUACIgOAAQgLAHgQAAQgIAAgGgDQgFAEgIADQgOAGgRAAQgKAAgKgCgAg5AXQAAAAAAAAQAAAAAAABQAAAAAAAAQAAAAAAABQAEAEALACIALABQAeABASgMQAGgEAEgFIgBACQgBAGALAEQAHACAIgBQAIgBAGgFQAEgDACgEIAAACQAAAFAFABQAKACAHgIQAEgEgBgGQAAgEgFgEQgHgHgNACIgEABQgMgKgUAFQAAgGgEgHQgFgHgGgDQgHgDgJAAQgHABgIAEQgGADgDAFQgHgGgMABQgKACgJAFQgHAFgDAEQAAAAAAABQAAAAAAAAQABABAAAAQABAAAAAAQAFgBADACQgHAAgIAJQgGAIABANIgBgDIgEgIQgCgDgEAAQgDAAgGAFQgEAGADAFQADAGAIACQAKADANgGQAGgDAGgGg");
	this.shape.setTransform(11.3544,4.4442);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_22, new cjs.Rectangle(0,0,22.7,8.9), null);


(lib.ClipGroup_21 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhvATIAAglIDfAAIAAAlg");
	mask.setTransform(11.2,1.875);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AglARQgMgCgJgFIAAAAQgTACgOgCQgSgEgCgMQgBgHAGgFQgBAEABADQACAFAGACQAEACAGgBQABgBAAAAQAAAAAAgBQAAAAAAAAQAAgBgBAAQgDgCAAgFQAIANAegKIAGgCQgEAGgKACQAAAAgBABQAAAAAAAAQAAABAAAAQAAAAAAABQAMAMAZAAQAYABARgJIAIgEQAGADAMAAQAPABAMgHIABAAQAJAFAOgDQAIgCAIgFIADgCIgBACQgIAJgUACIgPAAQgLAHgQAAQgIAAgFgDQgFAEgIADQgPAGgQAAQgKAAgLgCg");
	this.shape.setTransform(11.21,1.8758);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_21, new cjs.Rectangle(0,0,22.4,3.8), null);


(lib.ClipGroup_20 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhAAOIAAgbICBAAIAAAbg");
	mask.setTransform(6.5,1.4);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AggAMQgJgBgMgFIgKgGQAKAEAKACIALABIALgBIAQgEQAJgCAGgDQAGgFADgFQgBAGgEAEIABABQADACAKACIAQABIATgBIgEACQgNABgKAAIgZgDQgEAJgNACIgLABQgIAAgHgCg");
	this.shape.setTransform(6.35,1.4);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_20, new cjs.Rectangle(0,0,12.7,2.8), null);


(lib.ClipGroup_19 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhuANIAAgZIDdAAIAAAZg");
	mask.setTransform(11.125,1.325);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AgxAMQgUgBgPgGIgEgCIgWAFIATgIQAHgDAEgEQABAFAJACQAIADAMABQAcAEAVgGQAQgEAOgKQgBADgHAFIAAABIAKADIAoAFQAXABARAAQgWACgdAAQgUAAgagDIgCABQgLAFgSACIgMAAIgUgBg");
	this.shape.setTransform(11.125,1.3321);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_19, new cjs.Rectangle(0,0,22.3,2.7), null);


(lib.ClipGroup_18 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ak/CPIAAkdIJ/AAIAAEdg");
	mask.setTransform(32,14.275);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AkTCIQgSgFgLgHQgMgKgDgPQgBgJAEgEQADgEAIgCQAFgBAGABQAHgOARgKQASgLAVgDQAYgBANAOQgCgHAIgFQAIgFAHADQgHgIABgMQABgNAOgIQANgGAQABQARAAAKAHQAHAGADAFIABgDQAFgKAKgGIANgHIgBgCQgKgTAJgSQAHgPATgEQATgEAOAKQAOAKABASQAGgRAPgFQAPgEAKAFIAFAEQAAgHAJgEIAFgBQgHgKAAgPQABgOAHgLQAGgLAMgHQAKgGANgCQAMAAAKADQAKAEAJAIQAHAGAFALQAHgFAHABQALADAFALQADAIgEAJIAAABIAEABQAMAFAGAKQACAEACAJQABAKgCAGIgBAEIAAAAQAJgDAIAGQAHAFABAHQADAHgEAHIADgBQAIgCAJACQATADAJARQAIAPAAAQQAAALgCAJIAHAAQAIABAEAJQADAHgEAHIAAABQAEAEACADQACAFAAADQgBAEgDAEQgDADgGACIgKADQgMABgKAAIgYgDQgGAIgNADIgMABIgOgCQgOgCgLgGIgNADIghAEQgfAEglAAQgUAAgagDIgCABQgLAFgSACQgNABgTgCQgUgBgPgGIgEgCIgZAFIhXAKIgRAAQglAAgcgHgAkjBYQgGABgDAEQgDAFAAAFQABAGAIAHIASAIQAaAJAWAAQAOABATgDQARgBAPgFQAIgCAHgEQAHgCAHgFIALgJQgGAJgGAFIgJAJQAAAAAAAAQAAAAAAAAQAAAAAAAAQAAAAAAABQAKABALgBQALAAALgEQALgEAIgFQAKgGAGgIIAGgJIgBAEIgDAHQgCAEAAADQABAEAGADIALAFQALADANAAQAPgBAJgDQANgEAIgHIACgCIAAgBQgGgCgDgHQgDgHAAgGIAAgFQADAJAIAFQAIAGAMABQAJABAOgDQALgDAJgGQAIgFADgHIAAACQgBAEgFAGQgHAHgNAGIgMAEIAAACQAPAJAWABQAWAAARgIQAIgFAFgFQAEgFAEgIQAFgMgBgMIACASQAAAAAAAAQAAAAAAAAQAAAAAAAAQABAAAAAAQAEgFABgMIAAAIIgBALQgCAFACAEQABAEADABQAGAEAJgBQAGAAAIgEQAMgHAFgNQAEgNgEgOQgFgMgKgGIADAAQAIgBAFADIABAAQACgDgBgGIgDgGQAFADACADIABAAQADgCADgHQACgFAAgHQAAgHgCgEQgDgHgFgCQgGgEgIACIgBAAQAEAGgBAHQgBAGgEAEQABgRgBgFQgDgHgDgCQgDgDgFgCQgEgCgFAAQAGgCAEgBQAIgCAFADIAAgBIABgOQgCgIgEgEQgHgJgLAAIABgHQAAgHgEgEQgCgDgEgBQgDgBgDABQgHACgGAGQAAAAgBABQAAAAAAAAQAAAAAAAAQABAAAAAAQAKAKgDANIgCAFQAAgMgDgHQgEgKgHgDIgIgDQAGgFAHABIAAgBQAAgNgIgKQgIgKgNgEQgKgDgLADIgBAAQgPADgJAQQgHANABAQQABAKAFAGIAAAAQAEgDAHABQAGABAEACIACABQgFAAgFABQgIADgFAFQgGAFgEAHQgDAIgBAHIAAAQQgDgEgCgGQgCgIACgFQABgDADgDIAAAAQgEgFgEgCQgFgCgGAAQgLAAgJAGQgIAFgEAJQgEAJgBAJIAAAEIgDgLQgDgTgHgIQgEgGgFgDQgHgDgJAAQgPAAgLAOQgJANACASIABAEIAAAAQAGgEAJABQAHAAAGADQgMAAgGACQgHACgKAHQgJAFgFAJQgFAIgDAKQgDAKAAAKQgCgGAAgIQABgKgBgFQgEgLgOgEQgMgFgMACQgMACgKAIQgFAFgCAHQAAAEADAJIABADIABAAQAJgDAIACIADABQgMgBgMAGQgJAFgFAIQgEAHgCALQAAAIABAKIgCgEIgCgIIAAgRQAAgEgGgEIgMgFQgZgIgaARQgOAJgIAMIABAAQADABAFAEQAEAEABADIgKgGQgDgCgEAAIgEABgAEVBTQgFADgCAGIgCAGQAAAFACAEQAFAIAMgCQAKgBAFgJQAEgGgBgHQgBgIgHgDQgDgBgDAAQgHAAgHAFgAD5AMQgJAFgHAKIgEAIIgCALQAAAMAHAJQAIAKAKACQAMADAJgHQAIgFAEgMQACgLgBgKQgCgNgJgJQgGgGgGAAIgEABIAAAAQgFAAgFACg");
	this.shape.setTransform(32.0189,14.2901);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_18, new cjs.Rectangle(0.1,0,63.9,28.6), null);


(lib.ClipGroup_17 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ag0AlIAAhJIBpAAIAABJg");
	mask.setTransform(5.325,3.675);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AASAOIADgHIgBgBQgKABgGAGQgFAGgDAIIAAABQgBgIgFgDQgCgCgFABIAAABIACAIQgEgIgIgFQgHgFgJAAQgEAAgFABIAIgCQAFgCAGABIAHACIAFAAIACAAIADgBQAEAAAEABIAAAAQADgEAEAAQAAAAAAABQAAAAABAAQAAAAAAgBQAAAAAAAAIAAgNQAAgGAFgHQADgDAIgFQAHgEAGgBIAFAAIgIADQgLAEgFAKQgCAEAAAFIgBAFIABAEQAAABABAAQAAAAABAAQAAAAABAAQABAAAAAAIACAAIACAAIADABQAEACACgBIADgCIACgBQAFgDAJgBIAJABQgIAAgJAEQgGAEgDAFQgEAFgBAIIAAAPQgGgLACgMg");
	this.shape.setTransform(5.325,3.675);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_17, new cjs.Rectangle(0,0,10.7,7.4), null);


(lib.ClipGroup_16 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhAAjIAAhFICAAAIAABFg");
	mask.setTransform(6.45,3.5);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AgRAYQgBgGABgHQABgEACgCIAAgBQgDgFgIgDQgEgCgJABQgQABgIAMIgCADIABgDQADgIADgDQADgEAHgEQAGgEAGgCQAJgCAHAEIABAAQgBgLAJgIQgEAIABAFIACAGQABACADACQAEACAIgDQALgEAFAEIABAAQACgFAIgBQAGAAAGACQANADAHAPIAAABQgJgKgNgBQgJAAgFAFQAAAAAAAAQAAAAAAAAQAAAAAAAAQAAAAAAAAQAHADAEAGIACAEIgBgCQgIgIgMgBQgMgCgJAGQgJAEgCAJQgCAGABAMIAAABIgEgLg");
	this.shape.setTransform(6.45,3.5);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_16, new cjs.Rectangle(0,0,12.9,7), null);


(lib.ClipGroup_15 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhwAtIAAhZIDhAAIAABZg");
	mask.setTransform(11.3,4.475);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AgmArQgNgCgIgFIgBAAQgTACgNgDQgSgDgCgNQgCgLANgGQAJgEAIACQAAgEAEgEQADgDADgBIACgFQAHgOAYgCQAMAAAIADIADgEQAJgIAMgBQANgCAKAHQAKAGACAJIAAADQAQgEALAGIAIAGIAJAAQAOABAJAGQAGADACAFQABAGgFAHQgIALgUABQgHABgHgBQgLAHgQAAQgGAAgIgDQgFAEgIADQgPAGgRAAQgJAAgKgCgAg5AXIAAACQAGAFAKABQAKACAJgBQAXgBAQgKQAGgEAEgFIgBACQgBAGALAEQARAGAMgLQAEgEACgEIAAADQAAAFAFABQAKACAHgIQAEgFgBgFQAAgEgFgEQgHgHgNACIgEABQgGgFgJgBQgJgBgIACQAAgGgEgHQgFgHgGgDQgHgDgJAAQgHABgIAEQgFACgEAFQgHgFgMABQgLABgIAGQgGAEgDAFIAAABQAAAAAAABQAAAAABAAQAAAAAAAAQAAAAAAAAQAEgBAEACQgIAAgHAJQgGAIACANIgCgDIgEgIQgCgDgEAAQgEAAgFAFQgEAGADAFQADAGAIACQAKADANgGQAIgFAEgFg");
	this.shape.setTransform(11.3095,4.4868);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_15, new cjs.Rectangle(0,0,22.6,9), null);


(lib.ClipGroup_14 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhvATIAAglIDfAAIAAAlg");
	mask.setTransform(11.175,1.875);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AglARQgPgDgGgEIAAAAQgTACgOgDQgSgDgCgMQAAgHAFgFQgBAEABADQACAFAGACQAFACAFgBQAAgBABAAQAAAAAAgBQAAAAAAAAQAAgBgBAAQgDgDAAgFQAEAIAOAAQAKAAAKgEIAGgCQgEAGgKACQAAAAgBABQAAAAAAAAQAAABAAAAQAAAAAAABQAMAMAZAAQAZAAAQgIIAIgEQAEACAOABQAQAAALgGIABAAQAJAFAOgDQAJgDAHgEIADgCIgBACQgJAKgTABQgHABgIgBQgLAHgQAAQgGAAgHgDQgFAEgIADQgPAGgRAAQgKAAgKgCg");
	this.shape.setTransform(11.1727,1.8758);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_14, new cjs.Rectangle(0,0,22.4,3.8), null);


(lib.ClipGroup_13 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhwAtIAAhZIDhAAIAABZg");
	mask.setTransform(11.325,4.475);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AgmArQgNgCgIgFIgBAAQgSACgOgDQgSgDgCgNQgCgKAOgHQAIgEAIACQAAgEAEgEIAGgEIACgFQAHgPAYgBQAMgBAIAEIAEgEQAJgIALgBQANgCAKAHQALAHABAIIAAADQAQgEAMAGIAHAGIAJAAQAOABAJAGQAHAEABAEQABAHgFAGQgHAKgUACIgPAAQgLAHgQAAQgIAAgGgDQgDADgJAEQgPAGgRAAQgKAAgKgCgAg5AXIABACQAFAFAKABQALACAIgBQAYgBAPgKQAFgDAFgGIgBACQgBAGALAEQAHACAJgBQAIgBAGgFQADgEACgEIAAADQABAFAEABQAEABAGgCQAFgCACgDQAEgFgBgFQAAgEgEgEQgHgHgOACIgEABQgGgFgJgBQgIgBgJACQABgGgFgHQgEgHgGgDQgHgDgKAAQgHABgHAEQgGADgEAEQgHgFgMABQgKACgJAFQgFADgEAGIAAABIACABQADgBAEACQgIABgGAIQgGAHABAOIgGgLQgBgDgEAAQgFAAgEAFQgFAGADAFQADAFAIADQALADAMgGQAIgFAFgEg");
	this.shape.setTransform(11.3098,4.4868);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_13, new cjs.Rectangle(0,0,22.7,9), null);


(lib.ClipGroup_12 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhvATIAAglIDfAAIAAAlg");
	mask.setTransform(11.2,1.875);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AgkARQgNgCgJgFIAAAAQgTACgNgDQgSgDgDgMQAAgHAFgFQgBAEACADQACAFAFACQAFACAFgBQABgBAAAAQAAAAAAgBQAAAAAAAAQAAgBAAAAQgFgDABgEQAFAHANAAQAKAAAKgEIAHgCQgFAHgKABQAAAAgBABQAAAAAAAAQAAABAAAAQAAAAABABQALAMAaAAQAXABASgJIAHgEQAFACANABQAPABANgHIAAAAQAIAFAPgDQAKgDAGgEIADgCIgBACQgIAJgUACIgOAAQgLAHgQAAQgJAAgFgDQgEADgJAEQgPAGgRAAQgJAAgKgCg");
	this.shape.setTransform(11.1977,1.8758);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_12, new cjs.Rectangle(0,0,22.4,3.8), null);


(lib.ClipGroup_11 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhwAtIAAhZIDhAAIAABZg");
	mask.setTransform(11.325,4.475);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AgmArQgNgCgIgFIgBAAQgSACgOgDQgSgDgCgNQgCgLAOgGQAIgEAIACQAAgFAFgDQADgDACgBIACgFQAHgOAYgCQANAAAHADIAEgEQAJgIALgBQANgCAKAHQAKAGACAJIAAADQAQgEAMAGQAEACADAEIAJAAQAOABAJAGQAGADACAFQABAHgFAGQgIALgTABQgIABgHgBQgLAHgQAAQgGAAgIgDQgDADgJAEQgQAGgQAAQgKAAgKgCgAg5AXIABACQAFAFAKABQALACAIgBQAYgBAPgKQAFgDAFgGIgBACQgBAGALAEQAHACAJgBQAIgBAGgFQADgDACgFIAAADQABAFAEABQAEABAGgCQAFgCACgDQAEgFgBgFQAAgEgEgEQgHgHgNACIgFABQgGgFgJgBQgIgCgJADQABgGgFgHQgEgHgGgDQgHgDgJAAQgIABgHAEQgFACgFAFQgHgFgMABQgKABgJAGQgGAEgDAFIAAABIACABQAEgBADACQgIABgGAIQgGAHABAOIgCgDIgEgIQgBgDgEAAQgFAAgEAFQgFAGADAFQADAGAIACQALADAMgGQAIgFAFgFg");
	this.shape.setTransform(11.3098,4.4868);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_11, new cjs.Rectangle(0,0,22.7,9), null);


(lib.ClipGroup_10 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhvATIAAglIDfAAIAAAlg");
	mask.setTransform(11.2,1.875);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AgkARQgPgDgHgEIAAAAQgTACgNgDQgSgDgDgMQAAgHAFgFQgBADACAEQACAFAFACQAFACAFgBQABgBAAAAQAAAAAAgBQAAAAAAAAQAAgBAAAAQgEgDAAgFQAFAIANAAQAKAAAKgEIAHgCQgFAGgKACQAAAAgBABQAAAAAAAAQAAABAAAAQAAAAABABQALAMAaAAQAYAAARgIIAHgEQAFACANABQARAAALgGIAAAAQAJAFAOgDQAKgDAGgEIADgCIgBACQgIAKgUABQgHABgHgBQgLAHgQAAQgHAAgHgDQgEADgJAEQgPAGgRAAQgKAAgJgCg");
	this.shape.setTransform(11.1977,1.8758);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_10, new cjs.Rectangle(0,0,22.4,3.8), null);


(lib.ClipGroup_9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AoYAzIAAhlIQxAAIAABlg");
	mask.setTransform(53.675,5.075);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AjrAxQglgGgXgIIgDgBQgZAGgcAAQggAAgVgFQgUgGgOgJIgQAGQgWAHgRgCQgQgDgMgKQgMgLgCgPIgBgHQADAHADAEQAJALAQAGQAbALAggOQALgGAMgIQgCAFAAADQABAHAMAFQAIAEALADQA3AQA1gcQARgIAOgLIgJAOQgEAFAAABQABADAJADQAPAGAGACQAKACAMABQASABAbgDIAygJIACgCIgBgCQgIgFgJgJQAVAHAWgBQAZgBAVgNQALgGAHgIQgCAIgLANQgBABAAAAQAAAAAAAAQAAAAAAABQAAAAABAAQAQASAjAJQAbAIAggBQAVgBAYgKQAbgKAQgQQAQgRAAgVIACAFQADANgCAPQAAABAAAAQAAABAAAAQABAAAAABQABAAAAAAQANgBAKgTQAFgJACgMQAEANAEAHQAJAMARADQABAAAAAAQABABAAgBQAAAAABgBQAAAAAAgBIAAgPQAGALALAHQAMAIARACQATADAQgEQAMgCANgJQAHAIAOABIAYAAQAkgDAXgRIAHgFQAFAFAHACQAKACAQgEQANgFAMgKQAIgHADgGQACAIgDAIQgGAPgaAFQgRADgPgCQgKAIgSAFQglAKgtgFIgRgCQgIAHgFACQgPAIgbACQgZABgQgGIgPgIQgRALgSgBIgMgDQgJAIgJAEQgXAMgmAFQgdAEgagBQglgCgggMIgXgKQgMAIgSACQgUAEgZgEIgHgBQgFAEgMAFQgXAHghABIgOABQgOAAgMgCg");
	this.shape.setTransform(53.665,5.075);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_9, new cjs.Rectangle(0,0,107.4,10.2), null);


(lib.ClipGroup_8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AoYC9IAAl5IQxAAIAAF5g");
	mask.setTransform(53.675,18.925);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AjrC7QglgFgXgJIgDgBQgZAHgcAAQggAAgVgGQgUgGgOgIIgQAGQgWAHgRgDQgQgCgMgLQgMgLgCgQQgEgbAXgXQAWgVAcgEQASgEANAIQADgFAGgCQgDgHABgKQACgPALgOQALgMAOgGQALgFAMgBQgEgLAFgMQAFgQASgSQAOgNAPgEIAQgEQADgOALgLQALgJAPABIABgLQAEgQALgLQARgTAlgBQAhgBAZAOQAdAPAHAbQAEASgHAPQAYAFAPARIABABIAMgEQAQgGANAAQASgBAQAOQAFAFAEAHQAUgQAYgGQAhgJAhAOQAiAOAOAaQAVgFASALQAIAFACAIIANgHQAYgKAlADQAkADAVAOQAXAPAEAVQARACAUAIQARAHANAIQAMAIAIALIALgBQAPAAAMAGQANAHAEAIQAGAKgFAKQgGAPgaAGQgRADgPgCQgKAIgSAFQglALgtgFIgRgDQgIAHgFACQgPAJgbACQgZABgQgHIgPgIQgRAMgSgCIgMgDQgJAIgJAFQgXALgmAGQgdAEgagCQglgBgggMIgXgKQgMAHgSADQgUADgZgDIgHgBQgFAEgMAEQgXAIghABIgPAAQgOAAgLgCgAmGCEQARALAYABQAWABAUgIQAWgJAMgRQAFgHADgGQgCAKgDAGIAAADQAAAAAAAAQABAAAAAAQAAAAAAAAQABAAAAAAQAUgFAHgaIABAIQACAIAIAEQAFADALADQAkALArgIQAVgDAQgIQARgIAOgQQANgQAFgTQAGgVgFgTQgFgVgQgPQgKgJgIgDIgDAAQAHgMgFgPQgHgTgSgIIgEgBQAKgUgHgSQgGgRgRgKQgRgKgVgBQgWgBgRAJQgWALgJAYIABACIACAAQAUgDANAPQgLgFgKAAQgMAAgMAHQgVANgIAgQgDAOAAANQgGgGgCgKQgCgKACgIQAAgBAAAAQAAAAAAgBQAAAAAAAAQAAAAAAgBQgMgGgJABQgJACgIAHQgOAMgGAaQgDAMABAJQAAABAAAAQAAABAAAAQABAAAAAAQABAAABAAQATgEAPAQQAOANADAVIgTgQQgLgJgKgBQgOgCgQAKQgPAIgGAOQgIANADATQgMgCgKAGQgJAGgEAMQgNgPgXADQgXACgNAPQgHAJAAALQgBAMAIAIQANAOAggGQASgEALgJQALgKAIgPQAEASAQAKgAgQgsQgPAMgBAXQgBALAGAKQAGAKALAFIABAAQgJAIgGALQgIAOAAAQQAAARAKANQAJAMAUAKQARAIATACQAkAEAhgVQAhgVALglIACgHIAJAEQAKAFAGAIIACAAIABgBQADgZgIgUQgIgUgTgNQgHgGgJgFIAMAAQAMABAFAEQAAAAABAAQAAAAABAAQAAAAAAAAQABgBAAAAQAAgBAAAAQABAAgBgBQAAAAAAAAQAAAAAAgBQgYgWgLgIQgUgMgXgBQgNAAgUAEQgTAFgNAKIAAABQgGgIgJgDQgFgCgFAAQgIAAgKAIgAFYBuQAAABAAAAQgBAAAAABQAAAAABABQAAAAAAAAQAMANAaACQAYABASgLQAVgMACgTQADgXgYgNQgWgMgYAGQACgTgOgPIgCgDQgJgMgSgIQgkgOgmAPQgTAIgMALQgOAPgCASQgEAYAMAUQAMAVAYAHQAWAHAagFQAZgFATgPIABAAQgEAJgHAGgAHdBOQgJAAgFAGQgGAIAHAIQAGAGAJACQARADAIgKQAHgIgIgKQgFgGgLAAIgKABg");
	this.shape.setTransform(53.6905,18.9217);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_8, new cjs.Rectangle(0,0,107.4,37.9), null);


(lib.ClipGroup_7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AhLAdIAAg5ICXAAIAAA5g");
	mask.setTransform(7.575,2.875);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AAcAMQgPgIgTgBQgTgBgUAIQgMAFgIAGIAFgHQAPgPAQgCQAFgBgDgDQgKgMgVgDIgRgCQAQgEAPACQAXABAWAPQABABAAAAQABAAAAAAQAAAAABgBQAAAAAAAAQAGgNAVgEQAUgDAQAHQAFADAEAEQgmgHgTAKQgTAKAIACQATAEAJAJQAHAGACALQgGgKgLgHg");
	this.shape.setTransform(7.575,2.8667);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_7, new cjs.Rectangle(0,0,15.2,5.8), null);


(lib.ClipGroup_6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AieA8IAAh3IE9AAIAAB3g");
	mask.setTransform(15.9,6.025);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AAXA8QgQgDgLgKIgLADQgmAKgfgIQgMgDgMgJIgHgGQgRAGgPgJQgNgHACgMQADgMARgJQAPgHARgBQAOAAAIADIAEgFQAJgLAQgDIAJAAIAAgBQADgGAHgGQALgJAQgDQAOgDANAEQASAEAJAKQAGAGAAAGQASgDALAFQAPAHAFAKIABADQAFgCAFAAQAMgBALAEQAZAHAAAQQABAKgIAIQgHAGgKAEQgVAIgXgEIgQgEQgDAEgHAFQgPAIgRAAIgKAAgAhnAZQACAGAGAFQAIAGASADQAiAGAWgMIAMgIIAGAHQAIAGAMABQAXADAZgOQAagOgDgUQgCgSgcgGQgLgDgLABIAAABQAAgHgEgEQgEgGgKgFQgVgIgRAFQgPAFgKAMIgBACIACABQALAAAHAKQgIgEgEAAQgIgBgMACQgXAGgIAQQgDAFgDAOQgFgGABgHIABgFQABgEgCgCQgCgDgHgBQgGAAgGABQgNACgHAHQgFADgBADQAAAGAEADQAIAGALgBQAHAAAIgEQgEAFABAEgABhAKQgGAIACAIQADAHAHAEQAPAHAQgKQAHgEADgHQADgHgEgIQgFgLgOADIgEgBQgOAAgJALg");
	this.shape.setTransform(15.8877,6.0466);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_6, new cjs.Rectangle(0,0,31.8,12.1), null);


(lib.ClipGroup_5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AieAeIAAg7IE9AAIAAA7g");
	mask.setTransform(15.9,2.975);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AAXAdQgQgCgLgKIgLADQgmAJgfgHQgMgEgMgJIgHgFQgRAFgPgJQgNgGACgLQACgHAEgFIABAFQADAIAKAEQALAEALgEQABAAAAgBQAAAAABAAQAAAAAAgBQgBAAAAgBQgDgDAAgFIACgDQAAAEACADQACAFAHADQAJAFASABIAIAAQgJAFgLgDQgBAAgBAAQAAAAAAABQgBAAAAAAQAAABABABQAEAGANADQAKACANAAQAdABATgKIAKgGQAGAKAVABQAaACAUgNIAJgIIgIALIAAABQAFAIAPABQANABANgEQAOgDALgMQAFgGACgGQABADAAAEQABAJgIAHQgHAHgKAEQgVAHgXgEIgQgEQgDAEgHAFQgPAJgRAAIgKgBg");
	this.shape.setTransform(15.8877,2.9908);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_5, new cjs.Rectangle(0,0,31.8,6), null);


(lib.ClipGroup_4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AixBIIAAiPIFjAAIAACPg");
	mask.setTransform(17.825,7.225);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AASBIIgSgEIgQgEIgIgFQgHAEgGACQgNAFgTAAQgSgBgNgFQgLgFgKgMIgBgBIAAAAQgFACgKABQgQABgLgGQgNgGAAgMQAAgMAQgGIAJgDIAAgBQACgHAIgHQAHgHAIgDQALgFASABIAGABQAEgHAIgBIAHABQAIgKAKgFQAPgHAQgBQARgCAMAEIADABIAEgBQAHgCAEAAIABAAIAGgGQANgKAQgCQARgCAOAHQARAIAFAPIABAHQAHAAAFAFIAAAAIABAAQANAAANAGQAWAKAEASQACAKgGAKQgGAJgJAFQgIAFgPAAQgFAGgGADQgHAFgMACQgRADgJgGIgJAGQgSALgXAAIgMAAgAAcAgQgHAMgIAGQAAAAAAAAQgBAAAAABQAAAAAAAAQAAAAABABQAMAKAagEQAVgEANgPIADgEIADAFQAEAGAJAAQAIAAALgFQALgFAFgHQAFgGACgHIgBAKQAAAAAAABQAAAAABAAQAAAAAAABQAAAAABAAQAJgCADgIQACgHgCgJQgCgHgGgHQgGgHgMgDQgMgFgMACQACgDgDgDIgEgDQAAgJgEgGQgEgGgJgFQgRgHgXAHQgMAEgGAGIAAABIABABQAIACAFAMIgGgFQgHgFgIAAQgQgBgLAMIgIAMQgCgFADgGQAEgIAFgDQABAAAAAAQAAgBAAAAQAAAAAAAAQAAgBAAAAQgEgEgLgBQgJgBgJACQgKACgEADQgHADgIAGQgGAFgCAGQgIgCgGAEQgGAEgEAKQgEgHgIgCQgHgBgKAEQgJAEgFAGQgFAGgBAJQgHgBgHAEQgHADAAAHQABAHAIAFQAIADAIgBQALgBAGgDQAAgBAAAAQABAAAAAAQAAgBAAAAQgBAAAAAAQgFgGAEgLQADAMAIAJQAKAJAPAFQAhAKAagRQAJgGAGgKQgEAJgHAHQAAAAAAABQAAAAAAAAQAAAAAAABQAAAAAAAAQAFAFAKAAQAJAAAHgDQAUgIAGgSIABgBQgBAFgDAHg");
	this.shape.setTransform(17.825,7.2378);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_4, new cjs.Rectangle(0,0,35.7,14.5), null);


(lib.ClipGroup_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AixAqIAAhTIFjAAIAABTg");
	mask.setTransform(17.825,4.2);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AASApIgSgDIgQgFIgIgFQgHAFgGACQgNAEgTAAQgSgBgNgFQgLgEgKgMIgBgCIAAAAQgFACgKABQgQABgLgFQgNgHAAgKQAAgGAEgFIAAABQADAGAEADQAGAEAIAAQAJAAAKgEQABAAAAAAQAAAAABAAQAAAAAAgBQAAAAgBgBQgGgIANgPQABAJADAGQAEAHAHAEQANAGAVgCQAKgBAEgCQgGAFgOADIgBABIABABQAEAGANABQALAAAJgDQAYgGANgUQAEgFABgDQAAANgJAKIAAABIABABQALAEARgHQAOgHAIgNIgBAFQgCAMgEAGIAAABQAQAMAZgIQAQgFALgLIAAACQABADAIAAIAPAAQAVgDAIgGQAIgGAFgJQAEgIABgGQAFAHACAIQACAJgGAKQgGAIgJAFQgIAFgPAAQgFAGgGADQgHAGgMABQgRADgJgGIgJAHQgSALgXAAIgMgBg");
	this.shape.setTransform(17.825,4.21);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_3, new cjs.Rectangle(0,0,35.7,8.4), null);


(lib.ClipGroup_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AjvBhIAAjBIHfAAIAADBg");
	mask.setTransform(24.025,9.725);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AAYBhIgYgFIgVgGQgHgCgFgFQgIAGgJADQgTAHgZgBQgWAAgTgIQgRgHgLgPIgBgCIgBAAQgIADgMABQgUABgQgHQgSgJAAgQQAAgQAVgIIANgEIAAgBQACgIALgLQAKgKAKgEQARgHAWACIAJABQAGgKAKAAIAJAAQAKgMAPgIQAUgJAVgCQAYgCAQAFIAEACIAGgCQAJgDAGABIAAAAIAJgIQARgOAWgDQAWgCAUAJQAWALAHAUIABAJQALAAAGAGIAAABIABAAQASAAARAHQAdAPAGAYQACAOgIANQgHAMgNAHQgLAGgUABQgFAHgJAFQgLAHgPACQgWAEgNgIQgGAFgGAEQgaAOgfAAIgPAAgAAmArQgKARgKAHQgBAAAAABQgBAAAAAAQAAABAAAAQABABAAAAQASAOAigGQAdgFAQgUIAFgGIADAIQAHAHAMAAQAKAAAPgGQANgGAIgKQAFgHAFgMIgBAPQAAAAAAABQAAAAAAAAQABAAAAABQABAAAAAAQAMgDAFgLQADgIgEgNQgDgLgHgIQgIgJgQgFQgSgGgOACQABgEgDgEQgCgDgEgBQABgLgFgJQgGgJgNgGQgXgJgeAJQgQAFgIAIQgBABAAAAQAAABAAAAQAAABAAAAQAAAAABABQALACAHAQIgIgHQgJgHgLAAQgXgBgOAQQgDAEgIAMQgCgGAEgJQAFgKAHgEQABAAAAAAQAAgBAAAAQAAAAAAgBQAAAAAAgBQgGgGgOgBQgKgBgPADQgLACgIAEQgLAGgIAHQgJAIgCAGQgLgCgIAFQgJAGgEANQgHgKgKgCQgKgCgNAGQgMAFgGAJQgGAGgDAOQgKgBgIAEQgKAFAAAJQABALALAFQAKAFALgBQAOgBAJgFQABgBAAAAQAAAAAAgBQAAAAAAAAQAAgBAAAAQgIgHAGgQQAEARALALQANANAVAHQAUAGAVgDQAVgCARgLQANgIAIgOQgEAKgLANQgBAAAAAAQAAABAAAAQAAAAAAABQAAAAABAAQAHAGANAAQALAAAKgEQAagJAKgZIABgBQgBAGgEAJg");
	this.shape.setTransform(24.0298,9.7362);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_2, new cjs.Rectangle(0,0,48.1,19.5), null);


(lib.ClipGroup_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AjvA5IAAhxIHfAAIAABxg");
	mask.setTransform(24.025,5.65);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CBD9E1").s().p("AAYA4IgtgLQgHgCgFgFQgGAFgLAEQgTAHgZgBQgYgBgRgHQgQgGgMgQIgBgCIgBAAQgIADgMABQgUABgQgHQgSgJAAgPQAAgIAFgFIABABQAEAGAFAFQAHAFAMAAQAJAAARgEQAAAAABAAQAAAAAAgBQABAAgBgBQAAAAAAgBQgJgLASgUQAAALAFAJQAFAJALAGQASAJAbgEIASgEQgJAJgQACQgBABAAAAQgBAAAAABQAAAAAAABQAAAAABABQAGAIARABQAPAAAMgEQAhgJARgbQAEgFACgGQAAASgLANQgBABAAAAQAAABAAAAQAAABAAAAQABAAAAAAQARAGAWgKQAUgKAJgSIgBAIQgCAPgGAJQgBAAAAABQAAAAAAABQAAAAABAAQAAAAAAAAQALAJAQABQAOABAOgFQAWgIAPgOIAAABQACAFAKAAQAJABALgCQAcgDAMgIQAKgHAGgNQAGgKABgKQAIAKACAKQACAOgIANQgHALgNAHQgLAGgUABQgFAHgJAFQgLAHgPACQgWAEgNgIQgGAFgGAEQgaAPgfAAIgPgBg");
	this.shape.setTransform(24.0298,5.6622);

	var maskedShapeInstanceList = [this.shape];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_1, new cjs.Rectangle(0,0,48.1,11.3), null);


(lib.Group_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgIAiIAAhDIARAAIAABDg");
	this.shape.setTransform(32.8,4.325);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AADAiIgGgdIAAAdIgSAAIAAhDIASAAIAAAaIAHgaIARAAIgLAfIAMAkg");
	this.shape_1.setTransform(29.425,4.325);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AAMAiIAAgtIgGAtIgLAAIgGgsIAAAsIgPAAIAAhDIAWAAIADAOIABASIAEggIAXAAIAABDg");
	this.shape_2.setTransform(23.8,4.325);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgIAiQgEgCgDgDQgCgDgBgDIgBgLIAAgWQAAgKABgFQACgEAFgDQAFgDAGABQAFAAAFABQAEACACADIADAGIABAMIAAAVIgBAMQgBADgCADQgDADgEACQgDABgFABQgFgBgEgBgAgCgXIAAAHIAAAhIAAAGQAAABABAAQAAAAAAABQAAAAABAAQAAAAAAAAQAAAAABAAQAAAAAAAAQABgBAAAAQAAAAAAgBIABgGIAAghIgBgHIgCgBQAAAAAAAAQAAAAgBAAQAAABAAAAQgBAAAAAAg");
	this.shape_3.setTransform(18.375,4.35);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgMAgQgEgCgCgEQgBgEAAgKIAAgFIARAAIAAALIAAAFQAAABABAAQAAAAAAABQAAAAABAAQAAAAAAAAQAAAAABAAQAAAAAAAAQABgBAAAAQAAAAAAgBIABgHIAAgFIgBgGQAAAAAAgBQgBAAAAgBQAAAAgBAAQAAAAAAgBIgGAAIAAgJIAGAAIACgCIABgGIAAgDIgBgFIgCgBIgBABQgBABAAAEIAAAGIgRAAIAAgGQAAgKAEgEQAFgCAJAAQAMAAAEAEQAEAFAAAJQAAAFgBADQgCACgEACQAEACACACQACADAAAKQAAAJgCAEQgCAFgEACQgFACgHABQgHAAgFgEg");
	this.shape_4.setTransform(13.725,4.35);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AgKAGIAAgLIAVAAIAAALg");
	this.shape_5.setTransform(10.175,4.95);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AgNAbQgCgBgCgCIgBgFIAAgKIAAgkIARAAIAAAkIAAAJQAAAAAAAAQAAAAAAAAQABAAAAAAQAAAAAAAAQAAAAABAAQAAAAABAAQAAAAAAAAQAAAAAAAAIAAgJIAAgkIARAAIAAA2IgRAAIAAgEQgBACgCACQgCACgEgBQgEABgCgCg");
	this.shape_6.setTransform(6.7,5);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgKAhQgGgDgBgEQgCgEAAgIIAAgEIARAAIAAAIIABAFIABABQABAAAAAAQAAAAABAAQAAAAAAgBQABAAAAAAIABgEQAAgGgCgCIgHgHIgJgFIgEgFQgBgEAAgFQAAgIACgEQACgDAEgCQAFgDAGAAQAGAAAFADQAFACABADQACAEAAAIIAAADIgRAAIAAgGIAAgEIgCgBIgCABIgBAEIABAFQABACADADQAMAHADADQADAFAAAKQAAAHgBAEQgCADgFACQgFADgGAAQgGAAgFgDg");
	this.shape_7.setTransform(2.225,4.325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_1, new cjs.Rectangle(-2,-3,38.3,14.6), null);


(lib.aircraft_mc = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Asset2();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.aircraft_mc, new cjs.Rectangle(0,0,969,381), null);


(lib.Group_43 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_1();
	this.instance.setTransform(24,5.7,1,1,0,0,0,24,5.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_43, new cjs.Rectangle(0,0,48.1,11.3), null);


(lib.Group_42 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_2();
	this.instance.setTransform(24,9.7,1,1,0,0,0,24,9.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_42, new cjs.Rectangle(0,0,48.1,19.5), null);


(lib.Group_41 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_3();
	this.instance.setTransform(17.8,4.2,1,1,0,0,0,17.8,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_41, new cjs.Rectangle(0,0,35.7,8.4), null);


(lib.Group_40 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_4();
	this.instance.setTransform(17.8,7.2,1,1,0,0,0,17.8,7.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_40, new cjs.Rectangle(0,0,35.7,14.5), null);


(lib.Group_39 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_5();
	this.instance.setTransform(15.8,3,1,1,0,0,0,15.8,3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_39, new cjs.Rectangle(0,0,31.8,6), null);


(lib.Group_38 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_6();
	this.instance.setTransform(15.8,6,1,1,0,0,0,15.8,6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_38, new cjs.Rectangle(0,0,31.8,12.1), null);


(lib.Group_37 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_7();
	this.instance.setTransform(7.5,2.9,1,1,0,0,0,7.5,2.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_37, new cjs.Rectangle(0,0,15.2,5.8), null);


(lib.Group_36 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_8();
	this.instance.setTransform(53.7,18.9,1,1,0,0,0,53.7,18.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_36, new cjs.Rectangle(0,0,107.4,37.9), null);


(lib.Group_35 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_9();
	this.instance.setTransform(53.6,5,1,1,0,0,0,53.6,5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_35, new cjs.Rectangle(0,0,107.4,10.2), null);


(lib.Group_34 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_10();
	this.instance.setTransform(11.2,1.9,1,1,0,0,0,11.2,1.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_34, new cjs.Rectangle(0,0,22.4,3.8), null);


(lib.Group_33 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_11();
	this.instance.setTransform(11.3,4.5,1,1,0,0,0,11.3,4.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_33, new cjs.Rectangle(0,0,22.7,9), null);


(lib.Group_32 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_12();
	this.instance.setTransform(11.2,1.9,1,1,0,0,0,11.2,1.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_32, new cjs.Rectangle(0,0,22.4,3.8), null);


(lib.Group_31 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_13();
	this.instance.setTransform(11.3,4.5,1,1,0,0,0,11.3,4.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_31, new cjs.Rectangle(0,0,22.7,9), null);


(lib.Group_30 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_14();
	this.instance.setTransform(11.2,1.9,1,1,0,0,0,11.2,1.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_30, new cjs.Rectangle(0,0,22.4,3.8), null);


(lib.Group_29 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_15();
	this.instance.setTransform(11.3,4.5,1,1,0,0,0,11.3,4.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_29, new cjs.Rectangle(0,0,22.7,9), null);


(lib.Group_28 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_16();
	this.instance.setTransform(6.5,3.5,1,1,0,0,0,6.5,3.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_28, new cjs.Rectangle(0,0,12.9,7), null);


(lib.Group_27 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_17();
	this.instance.setTransform(5.3,3.6,1,1,0,0,0,5.3,3.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_27, new cjs.Rectangle(0,0,10.7,7.4), null);


(lib.Group_26 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_18();
	this.instance.setTransform(32,14.3,1,1,0,0,0,32,14.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_26, new cjs.Rectangle(0,0,64,28.6), null);


(lib.Group_25 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_19();
	this.instance.setTransform(11.1,1.3,1,1,0,0,0,11.1,1.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_25, new cjs.Rectangle(0,0,22.3,2.7), null);


(lib.Group_24 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_20();
	this.instance.setTransform(6.5,1.4,1,1,0,0,0,6.5,1.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_24, new cjs.Rectangle(0,0,13,2.8), null);


(lib.Group_23 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_21();
	this.instance.setTransform(11.2,1.9,1,1,0,0,0,11.2,1.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_23, new cjs.Rectangle(0,0,22.4,3.8), null);


(lib.Group_22 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_22();
	this.instance.setTransform(11.3,4.5,1,1,0,0,0,11.3,4.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_22, new cjs.Rectangle(0,0,22.7,8.9), null);


(lib.Group_21 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_23();
	this.instance.setTransform(11.2,1.9,1,1,0,0,0,11.2,1.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_21, new cjs.Rectangle(0,0,22.4,3.8), null);


(lib.Group_20 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_24();
	this.instance.setTransform(11.3,4.5,1,1,0,0,0,11.3,4.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_20, new cjs.Rectangle(0,0,22.7,8.9), null);


(lib.Group_19 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_25();
	this.instance.setTransform(19.7,4,1,1,0,0,0,19.7,4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_19, new cjs.Rectangle(0,0,39.3,8), null);


(lib.Group_18 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_26();
	this.instance.setTransform(19.7,7,1,1,0,0,0,19.7,7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_18, new cjs.Rectangle(0,0,39.3,14.2), null);


(lib.Group_17 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_27();
	this.instance.setTransform(7.9,4.2,1,1,0,0,0,7.9,4.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_17, new cjs.Rectangle(0,0,15.8,8.5), null);


(lib.Group_16 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_28();
	this.instance.setTransform(6.5,4.5,1,1,0,0,0,6.5,4.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_16, new cjs.Rectangle(0,0,13.1,8.9), null);


(lib.Group_15 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_29();
	this.instance.setTransform(39.1,17.1,1,1,0,0,0,39.1,17.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_15, new cjs.Rectangle(0,0,78.1,34.2), null);


(lib.Group_14 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_30();
	this.instance.setTransform(13.6,1.4,1,1,0,0,0,13.6,1.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_14, new cjs.Rectangle(0,0,27.2,2.9), null);


(lib.Group_13 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_31();
	this.instance.setTransform(8,1.6,1,1,0,0,0,8,1.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_13, new cjs.Rectangle(0,0,15.9,3.2), null);


(lib.Group_12 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_32();
	this.instance.setTransform(5.6,3.1,1,1,0,0,0,5.6,3.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_12, new cjs.Rectangle(0,0,11.2,6.1), null);


(lib.Group_11 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_33();
	this.instance.setTransform(4.7,3.2,1,1,0,0,0,4.7,3.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_11, new cjs.Rectangle(0,0,9.3,6.5), null);


(lib.Group_10 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_34();
	this.instance.setTransform(27.9,12.5,1,1,0,0,0,27.9,12.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_10, new cjs.Rectangle(0,0,55.9,24.9), null);


(lib.Group_9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_35();
	this.instance.setTransform(9.7,1.2,1,1,0,0,0,9.7,1.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_9, new cjs.Rectangle(0,0,19.4,2.3), null);


(lib.Group_8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_36();
	this.instance.setTransform(5.7,1.2,1,1,0,0,0,5.7,1.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_8, new cjs.Rectangle(0,0,11.4,2.4), null);


(lib.Group_7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_37();
	this.instance.setTransform(16.2,3.3,1,1,0,0,0,16.2,3.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_7, new cjs.Rectangle(0,0,32.6,6.7), null);


(lib.Group_6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_38();
	this.instance.setTransform(16.2,5.9,1,1,0,0,0,16.2,5.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_6, new cjs.Rectangle(0,0,32.6,11.8), null);


(lib.Group_5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_39();
	this.instance.setTransform(23.1,8.3,1,1,0,0,0,23.1,8.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_5, new cjs.Rectangle(0,0,46.2,16.6), null);


(lib.Group_4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_40();
	this.instance.setTransform(23.1,4.4,1,1,0,0,0,23.1,4.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_4, new cjs.Rectangle(0,0,46.2,8.8), null);


(lib.Group_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_41();
	this.instance.setTransform(4.1,2.6,1,1,0,0,0,4.1,2.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_3, new cjs.Rectangle(0,0,8.2,5.2), null);


(lib.Group_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_42();
	this.instance.setTransform(17.8,6.4,1,1,0,0,0,17.8,6.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_2, new cjs.Rectangle(0,0,35.6,12.8), null);


(lib.Group_1_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_43();
	this.instance.setTransform(17.8,3.4,1,1,0,0,0,17.8,3.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group_1_1, new cjs.Rectangle(0,0,35.6,6.8), null);


(lib.Group = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ClipGroup_44();
	this.instance.setTransform(3.1,2,1,1,0,0,0,3.1,2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Group, new cjs.Rectangle(0,0,6.3,4), null);


(lib.ClipGroup_0 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("A5zIlIAAxJMAznAAAIAARJg");
	mask.setTransform(165.225,54.925);

	// Layer_3
	this.instance = new lib.Group();
	this.instance.setTransform(44.5,62.95,1,1,0,0,0,3.1,2);
	this.instance.alpha = 0.4492;
	this.instance.compositeOperation = "multiply";

	this.instance_1 = new lib.Group_1_1();
	this.instance_1.setTransform(37.3,66.8,1,1,0,0,0,17.8,3.4);
	this.instance_1.alpha = 0.4492;
	this.instance_1.compositeOperation = "multiply";

	this.instance_2 = new lib.Group_2();
	this.instance_2.setTransform(37.3,63.75,1,1,0,0,0,17.8,6.4);
	this.instance_2.alpha = 0.4492;
	this.instance_2.compositeOperation = "multiply";

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgKA+IgMgHIgLAFQgSAGgSgIQgFgBgFgEIgUAEQgcACgTgGQgMgEgKgIQgIgIgBgIQgBgIAHgIQAEgGAJgDQAJgFAJgBIAIgBQACgDAGgGIAOgJQAJgGAOABIANADQABgFAEgGQAPgOAWgCQAMgBAMACQAagOAiAFQASADAKAHQAHAEADAIQAKABAIAGQAEABACAEIAFABIAOACQAPADALAGQANAGAEAJQAFAIgGAHQgEAGgIAAQAAAHgEAFQgLAQgiACQgOABgGgCIgDgCIgEAEQgFAEgHgBQgFAAgEgEIgBgBQgHAFgMAEQgOAEgLABIgOABQgKAAgHgCg");
	this.shape.setTransform(37.2999,63.7442);

	this.instance_3 = new lib.Group_3();
	this.instance_3.setTransform(67.8,69,1,1,0,0,0,4.1,2.6);
	this.instance_3.alpha = 0.4492;
	this.instance_3.compositeOperation = "multiply";

	this.instance_4 = new lib.Group_4();
	this.instance_4.setTransform(58.35,73.95,1,1,0,0,0,23.1,4.4);
	this.instance_4.alpha = 0.4492;
	this.instance_4.compositeOperation = "multiply";

	this.instance_5 = new lib.Group_5();
	this.instance_5.setTransform(58.35,70.05,1,1,0,0,0,23.1,8.3);
	this.instance_5.alpha = 0.4492;
	this.instance_5.compositeOperation = "multiply";

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgOBQQgHgDgIgGQgFAEgJADQgXAGgYgJQgGgCgHgEQgJACgRACQgkADgZgIQgQgFgLgKQgLgLgCgKQgCgUAbgNQALgFANgDIAJAAIALgMIASgMQANgIASACIAPADQACgHAGgGQASgTAegCQAQgCAOADQAigSAtAHQAXADANAJQAJAGAEAKQANABAKAHQAGADABAFIAIAAIARADQAWAFAMAGQARAJAFAMQAGAKgHAJQgFAHgLABQAAAHgFAIQgPAVgrADQgSABgIgDIgDgCIgGAFQgHAFgIgBQgHAAgFgFIgCgBQgKAGgPAFQgNAEgSADIgTABQgMAAgLgDg");
	this.shape_1.setTransform(58.3656,70.0318);

	this.instance_6 = new lib.Group_6();
	this.instance_6.setTransform(57.2,32.1,1,1,0,0,0,16.2,5.9);
	this.instance_6.alpha = 0.4492;
	this.instance_6.compositeOperation = "multiply";

	this.instance_7 = new lib.Group_7();
	this.instance_7.setTransform(57.2,34.6,1,1,0,0,0,16.2,3.3);
	this.instance_7.alpha = 0.4492;
	this.instance_7.compositeOperation = "multiply";

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AhNA5QgLgBgKgFIgOACQgUADgNgEQgSgGABgMQACgLARgIQAJgEALAAIAAgBQADgKANgIQALgHANgCQANgCARADIAJABIAAAAQACgEAFgCQAEgCAFAAIABgFQADgGAEgGQAKgLANgEQANgFAQADQARADAMAJQAGAEAEAJQAXgCANANQAEADACAFIADAAQALgBAJADQAYAJACAQQADASgXAJQgRAGgSABQgLAAgFgCIgFACQgeAMgggDQgSgBgNgHIgHgDIgKAFQgQAIgTAAQgJAAgJgCg");
	this.shape_2.setTransform(57.2598,32.0585);

	this.instance_8 = new lib.Group_8();
	this.instance_8.setTransform(74.3,34.8,1,1,0,0,0,5.7,1.2);
	this.instance_8.alpha = 0.4492;
	this.instance_8.compositeOperation = "multiply";

	this.instance_9 = new lib.Group_9();
	this.instance_9.setTransform(94.65,35.5,1,1,0,0,0,9.7,1.2);
	this.instance_9.alpha = 0.4492;
	this.instance_9.compositeOperation = "multiply";

	this.instance_10 = new lib.Group_10();
	this.instance_10.setTransform(95.25,24.6,1,1,0,0,0,27.9,12.5);
	this.instance_10.alpha = 0.4492;
	this.instance_10.compositeOperation = "multiply";

	this.instance_11 = new lib.Group_11();
	this.instance_11.setTransform(85.4,24.5,1,1,0,0,0,4.7,3.2);
	this.instance_11.alpha = 0.4492;
	this.instance_11.compositeOperation = "multiply";

	this.instance_12 = new lib.Group_12();
	this.instance_12.setTransform(96.6,28.1,1,1,0,0,0,5.6,3.1);
	this.instance_12.alpha = 0.4492;
	this.instance_12.compositeOperation = "multiply";

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("ACpB8IgngDQgNgBgYgEQgLgCgLgDIgDACQgNAFgSACQgSABgJgBQgOgBgMgFIgCgBIgoADQgfAAgcgEIgdgEIgLgCQgLAGgLABIgMABIgKAAQgMgDgFgHIgVADIgTgBIgJgDQgFgCgCgCQgEgDAAgEQAAgDABgEIAGgGIAAgBQgEgGADgGQAEgIAGgBQAEgBADABQgCgIAAgJQABgRAFgKQAIgPARgDQAGgBAJACIACAAQgCgGABgGQACgGAGgFQAHgEAHACIABAAIgCgEQgBgGABgHQABgHACgEQAGgKAKgEIAEgBIgBAAQgDgIADgHQAEgLAJgBQAGgBAHAEQADgIAIgHQAHgHAJgDQAJgDAKAAQAJABALAGQALAGAFAKQAGALAAALQABALgHAKIAAABIAFAAQAHADAAAGIAFgDQAKgEAMAEQAOAEAEAOQABgPAMgJQANgIAQADQAQADAHAOQAHAOgIASIgBACIALAFQAKAGADAJIABACQAEgGAFgEQAJgGAPAAQAOgBALAGQAMAGABAMQABAKgHAHQAHgCAGAEQAHAEgBAHQAMgNAVACQARABAQALQAQAJAFALIAKABQAGABAEAEQADADgBAIQgCANgLAJQgIAFgRAFQgaAHgkAAIgKgBg");
	this.shape_3.setTransform(95.2813,24.5527);

	this.instance_13 = new lib.Group_13();
	this.instance_13.setTransform(21.5,32.6,1,1,0,0,0,8,1.6);
	this.instance_13.alpha = 0.4492;
	this.instance_13.compositeOperation = "multiply";

	this.instance_14 = new lib.Group_14();
	this.instance_14.setTransform(50,32,1,1,0,0,0,13.6,1.4);
	this.instance_14.alpha = 0.4492;
	this.instance_14.compositeOperation = "multiply";

	this.instance_15 = new lib.Group_15();
	this.instance_15.setTransform(50.75,17.1,1,1,0,0,0,39.1,17.1);
	this.instance_15.alpha = 0.4492;
	this.instance_15.compositeOperation = "multiply";

	this.instance_16 = new lib.Group_16();
	this.instance_16.setTransform(36.15,17.6,1,1,0,0,0,6.5,4.5);
	this.instance_16.alpha = 0.4492;
	this.instance_16.compositeOperation = "multiply";

	this.instance_17 = new lib.Group_17();
	this.instance_17.setTransform(52.25,21.45,1,1,0,0,0,7.9,4.2);
	this.instance_17.alpha = 0.4492;
	this.instance_17.compositeOperation = "multiply";

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AkZCqQgPgBgIgLIgfAFQgRABgJgBQgGAAgGgDQgGgBgFgEQgEgEgCgFQAAgEACgGQACgEAFgFIAAAAIAAgBQgFgIADgKQAEgKAKgDQAEgBAFABQgDgKgBgPQAAgVAHgQQAKgXAYgFQAHgDANACIAEABQgEgIACgIQABgJAIgGQAJgIALADIABAAIgCgFQgDgIABgLQABgIADgIQAHgOAPgGIAEgBIAAgBQgFgMADgJQAFgPANgDQAIgCAKAGQAFgNAJgJQAKgKAMgFQAOgFANAAQANAAAPAIQAPAHAJAOQAJAPABAPQABASgIANIAAAAIAHABQAKAEABAJQACgEAFgCQANgGARAEQAJACAHAIQAHAGAEAJQAAgWAQgNQARgMAXADQAXAEALASQALAVgKAYIgCADQAJADAIAEQAMAHAHAMIACAEQADgHAIgHQANgKAUgBQAUgCAPAIQASAJACAPQACAOgJAKQAJgDAKAFQAKAFgCAJQAQgTAdABQAYACAYANQAVAMAJAQQAHgCAIABQAJACAEAFQAFAFgBAKQgCATgPANQgMAJgWAHQgpAMg7ABQgcAAgbgBIhTgKIgEACQgRAIgaAEQgWADgQgBQgVgBgQgFIgDgBQgTADglADQgkACgvgCIg5gGQgMAHgSAEIgRADIgGAAIgIgBg");
	this.shape_4.setTransform(50.7033,17.0929);

	this.instance_18 = new lib.Group_18();
	this.instance_18.setTransform(81.5,102.7,1,1,0,0,0,19.7,7);
	this.instance_18.alpha = 0.4492;
	this.instance_18.compositeOperation = "multiply";

	this.instance_19 = new lib.Group_19();
	this.instance_19.setTransform(81.5,105.85,1,1,0,0,0,19.7,4);
	this.instance_19.alpha = 0.4492;
	this.instance_19.compositeOperation = "multiply";

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AhcBGQgPgDgLgFIgRACQgYAEgQgFQgVgHABgOQABgOAVgJQAKgFAOgBIABgBQAEgNAPgJQANgIAQgCQAPgDAVADIALACIAAAAQADgFAFgCQAGgDAFAAIACgFQADgIAGgHQAKgNARgGQAQgFATADQAVAEAOALQAJAHADAIQAcgCAQAQQAEAEADAGIADgBQAPgBAJAEQAdALADATQADAVgbALQgUAIgWABQgKABgKgDIgGADQggANgrgDQgXgCgPgHIgIgEQgFADgGADQgVAJgZAAIgSgBg");
	this.shape_5.setTransform(81.4375,102.7783);

	this.instance_20 = new lib.Group_20();
	this.instance_20.setTransform(252.95,30.65,1,1,0,0,0,11.3,4.5);
	this.instance_20.alpha = 0.4492;
	this.instance_20.compositeOperation = "multiply";

	this.instance_21 = new lib.Group_21();
	this.instance_21.setTransform(252.85,33.2,1,1,0,0,0,11.2,1.9);
	this.instance_21.alpha = 0.4492;
	this.instance_21.compositeOperation = "multiply";

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgmArQgNgCgIgFIgBAAQgSACgOgCQgSgEgCgNQgCgKANgHQALgDAGABQAAgFAEgDIAGgEIACgFQAHgPAYgBQAMgBAIAEIADgEQAJgIAMgBQANgBAKAGQAKAGACAJQAAAAAAABQAAAAAAAAQAAABAAAAQAAABAAAAQAPgEANAGIAHAGIAJAAQAOABAJAGQAHAEABAEQABAGgFAHQgIAKgTACIgPAAQgLAHgQAAQgIAAgGgDQgFAEgHADQgPAGgRAAQgJAAgLgCg");
	this.shape_6.setTransform(252.9544,30.5942);

	this.instance_22 = new lib.Group_22();
	this.instance_22.setTransform(293.95,30.65,1,1,0,0,0,11.3,4.5);
	this.instance_22.alpha = 0.4492;
	this.instance_22.compositeOperation = "multiply";

	this.instance_23 = new lib.Group_23();
	this.instance_23.setTransform(293.85,33.2,1,1,0,0,0,11.2,1.9);
	this.instance_23.alpha = 0.4492;
	this.instance_23.compositeOperation = "multiply";

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgmArQgNgCgIgFIgBAAQgSACgOgCQgSgEgCgNQgCgKANgHQAKgDAHABQAAgFAEgDIAGgEIACgFQAHgPAYgBQALgBAJAEIADgEQAJgIAMgBQANgBAKAGQAKAGACAJIAAADQAPgEAMAGIAIAGIAJAAQAOABAJAGQAHAEABAEQABAGgFAHQgIAKgUACIgOAAQgLAHgQAAQgIAAgGgDQgFAEgIADQgOAGgRAAQgKAAgKgCg");
	this.shape_7.setTransform(294.0044,30.5942);

	this.instance_24 = new lib.Group_24();
	this.instance_24.setTransform(283.85,29.95,1,1,0,0,0,6.5,1.4);
	this.instance_24.alpha = 0.4492;
	this.instance_24.compositeOperation = "multiply";

	this.instance_25 = new lib.Group_25();
	this.instance_25.setTransform(260.5,30.65,1,1,0,0,0,11.1,1.3);
	this.instance_25.alpha = 0.4492;
	this.instance_25.compositeOperation = "multiply";

	this.instance_26 = new lib.Group_26();
	this.instance_26.setTransform(259.8,18.2,1,1,0,0,0,32,14.3);
	this.instance_26.alpha = 0.4492;
	this.instance_26.compositeOperation = "multiply";

	this.instance_27 = new lib.Group_27();
	this.instance_27.setTransform(271.15,18.1,1,1,0,0,0,5.3,3.6);
	this.instance_27.alpha = 0.4492;
	this.instance_27.compositeOperation = "multiply";

	this.instance_28 = new lib.Group_28();
	this.instance_28.setTransform(258.35,22.2,1,1,0,0,0,6.5,3.5);
	this.instance_28.alpha = 0.4492;
	this.instance_28.compositeOperation = "multiply";

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AkTCIQgSgFgLgHQgNgKgCgPQgBgJAEgEQADgEAIgCQAFgBAGABQAHgOARgKQASgLAVgDQAYgBANAOQgCgHAIgFQAIgFAHADQgHgIABgMQABgNAOgIQANgGAQABQARAAAKAHQAHAGADAFIABgDQAFgKAKgGIANgHIgBgCQgKgTAJgSQAHgPATgEQATgEAOAKQAOAKABASQAGgRAPgFQAPgEAKAFIAFAEQAAgHAJgEIAFgBQgHgKAAgPQABgOAHgLQAGgLAMgHQAKgGANgCQAMAAAKADQAKAEAJAIQAHAGAFALQAHgFAHABQALADAFALQAEAJgFAIIAAABIAEABQAMAFAGAKQACAEACAJQABAKgCAGIgBAEIAAAAQAJgDAIAGQAHAFABAHQADAHgEAHIADgBQAIgCAJACQATADAJARQAIAPAAAQQAAALgCAJIAHAAQAIABAEAJQADAHgEAHIAAABQAEAEACADQACAFAAADQgBAEgDAEQgDADgGACIgKADQgMABgKAAIgYgDQgGAIgNADIgMABIgOgCQgOgCgLgGIgNADIghAEQgfAEglAAQgUAAgagDIgCABQgLAFgSACQgNABgTgCQgUgBgPgGIgEgCIhDALQgdADgQABIgRAAQglAAgcgHg");
	this.shape_8.setTransform(259.8189,18.1901);

	this.instance_29 = new lib.Group_29();
	this.instance_29.setTransform(11.3,102.8,1,1,0,0,0,11.3,4.5);
	this.instance_29.alpha = 0.4492;
	this.instance_29.compositeOperation = "multiply";

	this.instance_30 = new lib.Group_30();
	this.instance_30.setTransform(11.2,105.4,1,1,0,0,0,11.2,1.9);
	this.instance_30.alpha = 0.4492;
	this.instance_30.compositeOperation = "multiply";

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgmArQgNgCgIgFIgBAAQgTACgNgDQgSgDgCgNQgCgLANgGQAJgEAIACQAAgEAEgEQADgDADgBIACgFQAHgOAYgCQAMAAAIADIADgEQAJgIAMgBQANgCAKAHQAKAGACAJIAAADQAQgEALAGIAIAGIAJAAQAOABAJAGQAGADACAFQABAGgFAHQgIALgUABQgHABgHgBQgLAHgQAAQgGAAgIgDQgFAEgIADQgPAGgQAAQgKAAgKgCg");
	this.shape_9.setTransform(11.3095,102.7868);

	this.instance_31 = new lib.Group_31();
	this.instance_31.setTransform(312.6,5.15,1,1,0,0,0,11.3,4.5);
	this.instance_31.alpha = 0.4492;
	this.instance_31.compositeOperation = "multiply";

	this.instance_32 = new lib.Group_32();
	this.instance_32.setTransform(312.5,7.75,1,1,0,0,0,11.2,1.9);
	this.instance_32.alpha = 0.4492;
	this.instance_32.compositeOperation = "multiply";

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgmArQgNgCgIgFIgBAAQgSACgOgDQgSgDgCgNQgCgKAOgHQAIgEAIACQAAgEAEgEIAGgEIACgFQAHgPAYgBQAMgBAIAEIAEgEQAJgIALgBQANgCAKAHQALAHABAIIAAADQAPgEANAGIAHAGIAJAAQAOABAJAGQAHAEABAEQABAHgFAGQgHAKgUACIgPAAQgLAHgQAAQgIAAgGgDQgDADgJAEQgPAGgRAAQgKAAgKgCg");
	this.shape_10.setTransform(312.6098,5.1368);

	this.instance_33 = new lib.Group_33();
	this.instance_33.setTransform(220.4,102.8,1,1,0,0,0,11.3,4.5);
	this.instance_33.alpha = 0.4492;
	this.instance_33.compositeOperation = "multiply";

	this.instance_34 = new lib.Group_34();
	this.instance_34.setTransform(220.3,105.4,1,1,0,0,0,11.2,1.9);
	this.instance_34.alpha = 0.4492;
	this.instance_34.compositeOperation = "multiply";

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgmArQgNgCgIgFIgBAAQgSACgOgDQgSgDgCgNQgCgLAOgGQAIgEAIACQAAgFAFgDQADgDACgBIACgFQAHgOAYgCQANAAAHADIAEgEQAJgIALgBQANgCAKAHQAKAGACAJIAAADQAQgEAMAGQAEACADAEIAJAAQAOABAJAGQAGADACAFQABAHgFAGQgIALgTABQgIABgHgBQgLAHgQAAQgGAAgIgDQgDADgJAEQgQAGgQAAQgKAAgKgCg");
	this.shape_11.setTransform(220.4098,102.7868);

	this.instance_35 = new lib.Group_35();
	this.instance_35.setTransform(179.5,76,1,1,0,0,0,53.6,5);
	this.instance_35.alpha = 0.4492;
	this.instance_35.compositeOperation = "multiply";

	this.instance_36 = new lib.Group_36();
	this.instance_36.setTransform(179.6,62.2,1,1,0,0,0,53.7,18.9);
	this.instance_36.alpha = 0.4492;
	this.instance_36.compositeOperation = "multiply";

	this.instance_37 = new lib.Group_37();
	this.instance_37.setTransform(162.15,60.65,1,1,0,0,0,7.5,2.9);
	this.instance_37.alpha = 0.4492;
	this.instance_37.compositeOperation = "multiply";

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AjrC7QglgFgXgJIgDgBQgZAHgcAAQggAAgVgGQgUgGgOgIIgQAGQgWAHgRgDQgQgCgMgLQgMgLgCgQQgEgbAXgXQAWgVAcgEQASgEANAIQADgFAGgCQgDgHABgKQACgPALgOQALgMAOgGQALgFAMgBQgEgLAFgMQAFgQASgSQAOgNAPgEIAQgEQADgOALgLQALgJAPABIABgLQAEgQALgLQARgTAlgBQAhgBAZAOQAdAPAHAbQAEASgHAPQAYAFAPARIABABIAMgEQAQgGANAAQARgBARAOQAFAFAEAHQAUgQAYgGQAhgJAhAOQAiAOAOAaQAVgFASALQAIAFACAIIANgHQAYgKAlADQAjADAWAOQAXAPAEAVQARACAUAIQARAHANAIQAMAIAIALIALgBQAPAAAMAGQANAHAEAIQAGAKgFAKQgGAPgaAGQgRADgPgCQgKAIgSAFQglALgtgFIgRgDQgGAGgHADQgPAJgbACQgZABgQgHIgPgIQgRAMgSgCIgMgDQgJAIgJAFQgXALgmAGQgdAEgagCQglgBgggMIgXgKQgMAHgSADQgUADgZgDIgHgBQgFAEgMAEQgXAIghABIgPAAQgOAAgLgCg");
	this.shape_12.setTransform(179.5905,62.2217);

	this.instance_38 = new lib.Group_38();
	this.instance_38.setTransform(287.95,102.75,1,1,0,0,0,15.8,6);
	this.instance_38.alpha = 0.4492;
	this.instance_38.compositeOperation = "multiply";

	this.instance_39 = new lib.Group_39();
	this.instance_39.setTransform(287.95,105.85,1,1,0,0,0,15.8,3);
	this.instance_39.alpha = 0.4492;
	this.instance_39.compositeOperation = "multiply";

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AAXA8QgQgDgLgKIgLADQgmAKgfgIQgMgDgMgJIgHgGQgRAGgPgJQgNgHACgMQADgMARgJQAPgHARgBQAOAAAIADIAEgFQAJgLAQgDIAJAAIAAgBQADgGAHgGQALgJAQgDQAOgDANAEQASAEAJAKQAGAFAAAHQASgDALAFQAPAHAFAKIABADQAFgCAFAAQAMAAALADQAZAHAAAQQABATgZAJQgVAIgXgEIgQgEQgDAEgHAFQgPAIgRAAIgKAAg");
	this.shape_13.setTransform(288.0367,102.7966);

	this.instance_40 = new lib.Group_40();
	this.instance_40.setTransform(312.6,66.15,1,1,0,0,0,17.8,7.2);
	this.instance_40.alpha = 0.4492;
	this.instance_40.compositeOperation = "multiply";

	this.instance_41 = new lib.Group_41();
	this.instance_41.setTransform(312.6,69.2,1,1,0,0,0,17.8,4.2);
	this.instance_41.alpha = 0.4492;
	this.instance_41.compositeOperation = "multiply";

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AASBIIgSgEIgQgEIgIgFQgHAEgGACQgNAFgTAAQgSgBgNgFQgLgFgKgMIgBgBIAAAAQgFACgKABQgQABgLgGQgNgGAAgMQAAgMAQgGIAJgDIAAgBQACgHAIgHQAHgHAIgDQALgFASABIAGABQAEgHAIgBIAHABQAIgKAKgFQAPgHAQgBQARgCAMAEIADABIAEgBQAHgCAFAAIAGgGQANgKAQgCQARgCAOAHQARAIAFAPIABAHQAHAAAFAFIAAAAIABAAQANAAANAGQAWAKAEASQACAKgGAKQgGAJgJAFQgIAFgPAAQgFAGgGADQgHAFgMACQgRADgJgGIgJAGQgSALgXAAIgMAAg");
	this.shape_14.setTransform(312.625,66.1878);

	this.instance_42 = new lib.Group_42();
	this.instance_42.setTransform(287.3,63.3,1,1,0,0,0,24,9.7);
	this.instance_42.alpha = 0.4492;
	this.instance_42.compositeOperation = "multiply";

	this.instance_43 = new lib.Group_43();
	this.instance_43.setTransform(287.3,67.45,1,1,0,0,0,24,5.7);
	this.instance_43.alpha = 0.4492;
	this.instance_43.compositeOperation = "multiply";

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AAYBhIgtgLQgHgCgFgFQgGAFgLAEQgTAHgZgBQgYgBgRgHQgQgGgMgQIgBgCIgBAAQgIADgMABQgUABgQgHQgSgJAAgQQAAgQAVgIIANgEIAAgBQACgIALgLQAKgKAKgEQARgHAWACIAJABQAGgKAKAAIAJAAQAKgMAPgIQAUgJAVgCQAYgCAQAFIAEACIAGgCQAJgDAGABIAAAAIAJgIQARgOAWgDQAWgCAUAJQAWALAHAUIABAJQALAAAGAGIAAABIABAAQASAAARAHQAdAPAGAYQACAOgIANQgHAMgNAHQgLAGgUABQgFAHgJAFQgLAHgPACQgWAEgNgIQgGAFgGAEQgaAOgfAAIgPAAg");
	this.shape_15.setTransform(287.3298,63.3362);

	var maskedShapeInstanceList = [this.instance,this.instance_1,this.instance_2,this.shape,this.instance_3,this.instance_4,this.instance_5,this.shape_1,this.instance_6,this.instance_7,this.shape_2,this.instance_8,this.instance_9,this.instance_10,this.instance_11,this.instance_12,this.shape_3,this.instance_13,this.instance_14,this.instance_15,this.instance_16,this.instance_17,this.shape_4,this.instance_18,this.instance_19,this.shape_5,this.instance_20,this.instance_21,this.shape_6,this.instance_22,this.instance_23,this.shape_7,this.instance_24,this.instance_25,this.instance_26,this.instance_27,this.instance_28,this.shape_8,this.instance_29,this.instance_30,this.shape_9,this.instance_31,this.instance_32,this.shape_10,this.instance_33,this.instance_34,this.shape_11,this.instance_35,this.instance_36,this.instance_37,this.shape_12,this.instance_38,this.instance_39,this.shape_13,this.instance_40,this.instance_41,this.shape_14,this.instance_42,this.instance_43,this.shape_15];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_15},{t:this.instance_43},{t:this.instance_42},{t:this.shape_14},{t:this.instance_41},{t:this.instance_40},{t:this.shape_13},{t:this.instance_39},{t:this.instance_38},{t:this.shape_12},{t:this.instance_37},{t:this.instance_36},{t:this.instance_35},{t:this.shape_11},{t:this.instance_34},{t:this.instance_33},{t:this.shape_10},{t:this.instance_32},{t:this.instance_31},{t:this.shape_9},{t:this.instance_30},{t:this.instance_29},{t:this.shape_8},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.shape_7},{t:this.instance_23},{t:this.instance_22},{t:this.shape_6},{t:this.instance_21},{t:this.instance_20},{t:this.shape_5},{t:this.instance_19},{t:this.instance_18},{t:this.shape_4},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.shape_3},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.shape_2},{t:this.instance_7},{t:this.instance_6},{t:this.shape_1},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.shape},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup_0, new cjs.Rectangle(0,0,330.5,109.9), null);


(lib.ClipGroup = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("A5zIlIAAxJMAznAAAIAARJg");
	mask.setTransform(165.225,54.925);

	// Layer_3
	this.instance = new lib.ClipGroup_0();
	this.instance.setTransform(165.2,54.9,1,1,0,0,0,165.2,54.9);

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ClipGroup, new cjs.Rectangle(0,0,330.5,109.9), null);


(lib.sky = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_6
	this.instance = new lib.ClipGroup();
	this.instance.setTransform(-203.6,66.85,0.7425,0.7425,0,0,0,165.2,54.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:127.9},119).wait(1));

	// Layer_5
	this.instance_1 = new lib.ClipGroup();
	this.instance_1.setTransform(-101.25,69.55,0.5227,0.4851,0,0,180,165.2,55);
	this.instance_1.alpha = 0.6211;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:230.25},119).wait(1));

	// Layer_1
	this.instance_2 = new lib.ClipGroup();
	this.instance_2.setTransform(127.9,66.85,0.7425,0.7425,0,0,0,165.2,54.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:454.8},119).wait(1));

	// _Clip_Group_
	this.instance_3 = new lib.ClipGroup();
	this.instance_3.setTransform(230.25,69.55,0.5227,0.4851,0,0,180,165.2,55);
	this.instance_3.alpha = 0.6211;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:557.15},119).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-326.2,26.1,969.7,81.6);


// stage content:
(lib.aircraft = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0];
	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		// ===============================
		// STAGE REFERENCE
		// ===============================
		
		var stageRef = this;
		
		// ===============================
		// MOVEMENT RANGE (1280 x 720)
		// ===============================
		
		var minY = 0;     // TOP (High altitude)
		var maxY = 720;   // BOTTOM (Low altitude)
		
		// ===============================
		// ALTITUDE RANGE
		// ===============================
		
		var minAlt = 10000;   // Bottom
		var maxAlt = 40000;   // Top
		
		// ===============================
		// NEEDLE ROTATION RANGE
		// ===============================
		
		var minRotation = -180;  // Bottom
		var maxRotation = 0;     // Top
		
		// ===============================
		// DRAG SUPPORT (Mouse + Touch)
		// ===============================
		
		stageRef.aircraft_mc.cursor = "pointer";
		
		var offsetY;
		
		// Mouse / Touch start
		stageRef.aircraft_mc.on("mousedown", startDrag);
		
		function startDrag(evt) {
		
		    offsetY = this.y - evt.stageY;
		
		    this.on("pressmove", function(evt) {
		
		        this.y = evt.stageY + offsetY;
		
		        limitAircraft(this);
		        updateAltitude();
		
		    });
		
		}
		
		// ===============================
		// KEYBOARD CONTROL
		// ===============================
		
		window.addEventListener("keydown", moveAircraft);
		
		function moveAircraft(e) {
		
		    var step = 8;
		
		    if (e.key === "ArrowUp") {
		
		        stageRef.aircraft_mc.y -= step;
		
		    }
		
		    if (e.key === "ArrowDown") {
		
		        stageRef.aircraft_mc.y += step;
		
		    }
		
		    limitAircraft(stageRef.aircraft_mc);
		    updateAltitude();
		
		}
		
		// ===============================
		// LIMIT MOVEMENT
		// ===============================
		
		function limitAircraft(obj) {
		
		    if (obj.y < minY) obj.y = minY;
		    if (obj.y > maxY) obj.y = maxY;
		
		}
		
		// ===============================
		// ALTITUDE + NEEDLE UPDATE
		// ===============================
		
		function updateAltitude() {
		
		    var yPos = stageRef.aircraft_mc.y;
		
		    // Convert Y to percent
		    var percent =
		        (maxY - yPos) /
		        (maxY - minY);
		
		    // Calculate altitude
		    var altitude =
		        Math.round(
		            minAlt +
		            percent *
		            (maxAlt - minAlt)
		        );
		
		    // Calculate rotation
		    var rotation =
		        minRotation +
		        percent *
		        (maxRotation - minRotation);
		
		    // Apply rotation
		    stageRef.needle_mc.rotation = rotation;
		
		    // Update text
		    stageRef.altitude_txt.text =
		        altitude.toLocaleString() + " FT";
		
		}
		
		// ===============================
		// INITIAL UPDATE
		// ===============================
		
		updateAltitude();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// altitude_txt
	this.altitude_txt = new cjs.Text("altitude_txt", "bold 13px 'Consolas'", "#D0D1CE");
	this.altitude_txt.name = "altitude_txt";
	this.altitude_txt.textAlign = "center";
	this.altitude_txt.lineHeight = 17;
	this.altitude_txt.lineWidth = 90;
	this.altitude_txt.parent = this;
	this.altitude_txt.setTransform(1022.55,547.15);

	this.timeline.addTween(cjs.Tween.get(this.altitude_txt).wait(1));

	// pivot
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#0D0D0D").ss(3).p("AApAAQAAARgMAMQgMAMgRAAQgQAAgMgMQgMgMAAgRQAAgQAMgMQAMgMAQAAQARAAAMAMQAMAMAAAQg");
	this.shape.setTransform(1022.1703,460.7115,0.5303,0.5303);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#40403F").s().p("AgcAdQgMgMAAgRQAAgQAMgMQAMgMAQAAQARAAAMAMQAMAMAAAQQAAARgMAMQgMAMgRAAQgQAAgMgMg");
	this.shape_1.setTransform(1022.1703,460.7115,0.5303,0.5303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// needle_mc
	this.needle_mc = new lib.needle_mc();
	this.needle_mc.name = "needle_mc";
	this.needle_mc.setTransform(1023.85,459.4,1,1,0,0,0,16.4,153.7);

	this.timeline.addTween(cjs.Tween.get(this.needle_mc).wait(1));

	// UI
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D0D1CE").s().p("AgNBDIAAhtIgoAAIAAgYIBrAAIAAAYIgoAAIAABtg");
	this.shape_2.setTransform(1030.175,360.05);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D0D1CE").s().p("AgvBDIAAiFIBfAAIAAAYIhDAAIAAAfIA7AAIAAAWIg7AAIAAA4g");
	this.shape_3.setTransform(1019.275,360.05);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D0D1CE").s().p("AgZBDQgLgHgGgLQgGgKgCgOQgDgNAAgNQAAgYAHgPQAGgQANgIQAMgIAPAAQAQAAAMAIQAMAIAHAQQAHAPAAAYQAAANgDANQgCAOgGAKQgGALgLAHQgKAGgQAAQgPAAgKgGgAgSgjQgGANABAWQAAASACALQADALAGAEQAFAFAHAAQAIAAAFgFQAGgEACgLQADgLAAgSQAAgWgFgNQgGgNgNAAQgMAAgGANg");
	this.shape_4.setTransform(1046.325,595.25);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#D0D1CE").s().p("AgZBDQgLgHgGgLQgGgKgCgOQgDgNAAgNQAAgYAHgPQAGgQANgIQAMgIAPAAQAQAAAMAIQAMAIAHAQQAHAPAAAYQAAANgDANQgCAOgGAKQgGALgLAHQgKAGgQAAQgPAAgKgGgAgSgjQgGANABAWQAAASACALQADALAGAEQAFAFAHAAQAIAAAFgFQAGgEACgLQADgLAAgSQAAgWgFgNQgGgNgNAAQgMAAgGANg");
	this.shape_5.setTransform(1033.975,595.25);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D0D1CE").s().p("AgZBDQgLgHgGgLQgGgKgCgOQgDgNAAgNQAAgYAHgPQAGgQANgIQAMgIAPAAQAQAAAMAIQAMAIAHAQQAHAPAAAYQAAANgDANQgCAOgGAKQgGALgLAHQgKAGgQAAQgPAAgKgGgAgSgjQgGANABAWQAAASACALQADALAGAEQAFAFAHAAQAIAAAFgFQAGgEACgLQADgLAAgSQAAgWgFgNQgGgNgNAAQgMAAgGANg");
	this.shape_6.setTransform(1021.625,595.25);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#D0D1CE").s().p("AgPAdQgBgBAAAAQAAgBAAAAQgBgBAAAAQAAgBAAgBQAAgDADgBIAHgEQAEgBADgEQADgEAAgHIgDABIgCABQgHgBgEgEQgEgEAAgGQAAgHAFgFQAFgEAHgBQAFABAEADQAFADACAGQACAGAAAGQgBAKgCAGQgDAGgFAFIgEADIgGAEQgEACgDgBQgDABgCgCg");
	this.shape_7.setTransform(1012.525,602.2);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#D0D1CE").s().p("AgZBDQgLgHgGgLQgGgKgCgOQgDgNAAgNQAAgYAHgPQAGgQANgIQAMgIAPAAQAQAAAMAIQAMAIAHAQQAHAPAAAYQAAANgDANQgCAOgGAKQgGALgLAHQgKAGgQAAQgPAAgKgGgAgSgjQgGANABAWQAAASACALQADALAGAEQAFAFAHAAQAIAAAFgFQAGgEACgLQADgLAAgSQAAgWgFgNQgGgNgNAAQgMAAgGANg");
	this.shape_8.setTransform(1003.175,595.25);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#D0D1CE").s().p("AAHBEQgEgFAAgHIAAhMIgZAAQgFAAgCgCQgDgDgBgGQAAgFAEgDQAEgCAHgBIAIgCQAIgCADgEQAEgFACgFIAGgIQADgDAGgBQAFAAADADQADADABAIIAAByQgBAHgDAFQgDAFgJAAQgIAAgDgFg");
	this.shape_9.setTransform(991.95,595.25);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#D0D1CE").s().p("AgZBCQgLgGgGgLQgGgLgCgNQgDgNAAgMQAAgYAHgRQAGgPANgIQAMgIAPAAQAQAAAMAIQAMAIAHAPQAHARAAAYQAAAMgDANQgCANgGALQgGALgLAGQgKAHgQAAQgPAAgKgHgAgSgjQgGANABAWQAAASACALQADALAGAFQAFAEAHAAQAIAAAFgEQAGgFACgLQADgLAAgSQAAgWgFgNQgGgMgNAAQgMAAgGAMg");
	this.shape_10.setTransform(939.425,460.4);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#D0D1CE").s().p("AgZBCQgLgGgGgLQgGgLgCgNQgDgNAAgMQAAgYAHgRQAGgPANgIQAMgIAPAAQAQAAAMAIQAMAIAHAPQAHARAAAYQAAAMgDANQgCANgGALQgGALgLAGQgKAHgQAAQgPAAgKgHgAgSgjQgGANABAWQAAASACALQADALAGAFQAFAEAHAAQAIAAAFgEQAGgFACgLQADgLAAgSQAAgWgFgNQgGgMgNAAQgMAAgGAMg");
	this.shape_11.setTransform(927.125,460.4);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#D0D1CE").s().p("AgZBCQgLgGgGgLQgGgLgCgNQgDgNAAgMQAAgYAHgRQAGgPANgIQAMgIAPAAQAQAAAMAIQAMAIAHAPQAHARAAAYQAAAMgDANQgCANgGALQgGALgLAGQgKAHgQAAQgPAAgKgHgAgSgjQgGANABAWQAAASACALQADALAGAFQAFAEAHAAQAIAAAFgEQAGgFACgLQADgLAAgSQAAgWgFgNQgGgMgNAAQgMAAgGAMg");
	this.shape_12.setTransform(914.775,460.4);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#D0D1CE").s().p("AgPAcQgBAAAAAAQAAgBAAAAQgBgBAAAAQAAgBAAgBQAAgDADgCIAHgDQAEgCADgDQADgEAAgHIgDABIgCAAQgHAAgEgDQgEgFAAgGQAAgHAFgFQAFgEAHAAQAFgBAEAEQAFADACAGQACAGAAAHQgBAJgCAGQgDAGgFAFIgEADIgGADQgEADgDAAQgDAAgCgDg");
	this.shape_13.setTransform(905.675,467.35);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#D0D1CE").s().p("AgfBDQgKgFgFgHQgFgGAAgGQAAgGAEgEQAEgDAHgBQAEABADACIAGAHIAIAHQAEADAIAAQAHAAAGgEQAGgDADgGQADgGAAgHQAAgIgEgGQgDgFgGgDQgGgCgHAAQgIABgFABIgJAFQgEACgFAAQgGAAgEgDQgEgDAAgGIABgGIAAgFIAHgrQABgFAEgEQADgDAFAAIA8AAQAGgBADAEQAEACAAAHQAAAHgEADQgDADgGAAIgyAAIgGAeIABABQAFgFAIgCQAHgDAHAAQANAAAKAGQALAFAHAKQAGAJABAQQgBAQgHALQgHALgMAGQgNAGgPAAQgRAAgLgFg");
	this.shape_14.setTransform(896.325,460.5469);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#D0D1CE").s().p("AgkBIQgGAAgDgDQgEgCgCgDIgBgHQAAgLAJgMQAKgLASgMIARgLIAMgIQAEgDACgFQACgEAAgGQAAgHgDgEQgDgFgFgCQgEgCgGAAQgJgBgGAFQgHAFgDAMQgBAGgDACQgDADgGAAQgGAAgEgDQgEgDAAgHQAAgNAHgJQAHgKAMgGQAMgGAOAAQAQABAMAGQALAFAHAKQAGAJAAAJQAAANgEAJQgEAJgIAFQgHAHgLAGIgaAQQgKAHgCAFIA7AAQAGAAAEADQADADAAAHQAAAHgDADQgEADgHAAg");
	this.shape_15.setTransform(884.525,460.275);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#D0D1CE").s().p("AgZBCQgLgGgGgLQgGgLgCgNQgDgNAAgMQAAgYAHgRQAGgPANgIQAMgIAPAAQAQAAAMAIQAMAIAHAPQAHARAAAYQAAAMgDANQgCANgGALQgGALgLAGQgKAHgQAAQgPAAgKgHgAgSgiQgGAMABAWQAAASACALQADAKAGAGQAFAEAHAAQAIAAAFgEQAGgGACgKQADgLAAgSQAAgWgFgMQgGgNgNAAQgMAAgGANg");
	this.shape_16.setTransform(953.825,521.05);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#D0D1CE").s().p("AgZBCQgLgGgGgLQgGgLgCgNQgDgNAAgMQAAgYAHgRQAGgPANgIQAMgIAPAAQAQAAAMAIQAMAIAHAPQAHARAAAYQAAAMgDANQgCANgGALQgGALgLAGQgKAHgQAAQgPAAgKgHgAgSgiQgGAMABAWQAAASACALQADAKAGAGQAFAEAHAAQAIAAAFgEQAGgGACgKQADgLAAgSQAAgWgFgMQgGgNgNAAQgMAAgGANg");
	this.shape_17.setTransform(941.475,521.05);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#D0D1CE").s().p("AgZBCQgLgGgGgLQgGgLgCgNQgDgNAAgMQAAgYAHgRQAGgPANgIQAMgIAPAAQAQAAAMAIQAMAIAHAPQAHARAAAYQAAAMgDANQgCANgGALQgGALgLAGQgKAHgQAAQgPAAgKgHgAgSgiQgGAMABAWQAAASACALQADAKAGAGQAFAEAHAAQAIAAAFgEQAGgGACgKQADgLAAgSQAAgWgFgMQgGgNgNAAQgMAAgGANg");
	this.shape_18.setTransform(929.175,521.05);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#D0D1CE").s().p("AgPAcQgBAAAAAAQAAgBAAAAQgBgBAAAAQAAgBAAAAQAAgEADgCIAHgDQAEgCADgDQADgEAAgHIgDABIgCAAQgHAAgEgDQgEgFAAgGQAAgHAFgFQAFgFAHABQAFgBAEAEQAFADACAGQACAGAAAHQgBAJgCAGQgDAGgFAFIgEADIgGADQgEACgDABQgDgBgCgCg");
	this.shape_19.setTransform(920.075,528);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#D0D1CE").s().p("AgZBCQgLgGgGgLQgGgLgCgNQgDgNAAgMQAAgYAHgRQAGgPANgIQAMgIAPAAQAQAAAMAIQAMAIAHAPQAHARAAAYQAAAMgDANQgCANgGALQgGALgLAGQgKAHgQAAQgPAAgKgHgAgSgiQgGAMABAWQAAASACALQADAKAGAGQAFAEAHAAQAIAAAFgEQAGgGACgKQADgLAAgSQAAgWgFgMQgGgNgNAAQgMAAgGANg");
	this.shape_20.setTransform(910.675,521.05);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#D0D1CE").s().p("AgkBIQgGAAgDgDQgEgCgCgDIgBgHQAAgLAJgMQAKgLASgMIARgLIAMgIQAEgDACgFQACgEAAgGQAAgHgDgEQgDgFgFgCQgEgCgGAAQgJgBgGAFQgHAFgDAMQgBAGgDACQgDADgGAAQgGAAgEgDQgEgDAAgHQAAgNAHgJQAHgKAMgGQAMgGAOAAQAQABAMAGQALAFAHAKQAGAJAAAJQAAANgEAJQgEAJgIAFQgHAHgLAGIgaAQQgKAHgCAFIA7AAQAGAAAEADQADADAAAHQAAAHgDADQgEADgHAAg");
	this.shape_21.setTransform(898.525,520.925);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#D0D1CE").s().p("AgZBDQgLgHgGgLQgGgLgCgNQgDgNAAgNQAAgYAHgPQAGgQANgIQAMgIAPAAQAQAAAMAIQAMAIAHAQQAHAPAAAYQAAANgDANQgCANgGALQgGALgLAHQgKAGgQAAQgPAAgKgGgAgSgjQgGANABAWQAAASACALQADALAGAEQAFAFAHAAQAIAAAFgFQAGgEACgLQADgLAAgSQAAgWgFgNQgGgNgNABQgMgBgGANg");
	this.shape_22.setTransform(955.775,395.35);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#D0D1CE").s().p("AgZBDQgLgHgGgLQgGgLgCgNQgDgNAAgNQAAgYAHgPQAGgQANgIQAMgIAPAAQAQAAAMAIQAMAIAHAQQAHAPAAAYQAAANgDANQgCANgGALQgGALgLAHQgKAGgQAAQgPAAgKgGgAgSgjQgGANABAWQAAASACALQADALAGAEQAFAFAHAAQAIAAAFgFQAGgEACgLQADgLAAgSQAAgWgFgNQgGgNgNABQgMgBgGANg");
	this.shape_23.setTransform(943.425,395.35);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#D0D1CE").s().p("AgZBDQgLgHgGgLQgGgLgCgNQgDgNAAgNQAAgYAHgPQAGgQANgIQAMgIAPAAQAQAAAMAIQAMAIAHAQQAHAPAAAYQAAANgDANQgCANgGALQgGALgLAHQgKAGgQAAQgPAAgKgGgAgSgjQgGANABAWQAAASACALQADALAGAEQAFAFAHAAQAIAAAFgFQAGgEACgLQADgLAAgSQAAgWgFgNQgGgNgNABQgMgBgGANg");
	this.shape_24.setTransform(931.125,395.35);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#D0D1CE").s().p("AgPAdQgBgBAAAAQAAgBAAAAQgBgBAAAAQAAgBAAgBQAAgDADgBIAHgEQAEgCADgDQADgEAAgHIgDABIgCABQgHgBgEgEQgEgEAAgGQAAgHAFgFQAFgEAHgBQAFABAEADQAFAEACAFQACAGAAAHQgBAJgCAGQgDAGgFAFIgEADIgGAEQgEACgDAAQgDAAgCgCg");
	this.shape_25.setTransform(922.025,402.3);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#D0D1CE").s().p("AgZBDQgLgHgGgLQgGgLgCgNQgDgNAAgNQAAgYAHgPQAGgQANgIQAMgIAPAAQAQAAAMAIQAMAIAHAQQAHAPAAAYQAAANgDANQgCANgGALQgGALgLAHQgKAGgQAAQgPAAgKgGgAgSgjQgGANABAWQAAASACALQADALAGAEQAFAFAHAAQAIAAAFgFQAGgEACgLQADgLAAgSQAAgWgFgNQgGgNgNABQgMgBgGANg");
	this.shape_26.setTransform(912.625,395.35);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#D0D1CE").s().p("AgZBFQgKgDgFgGQgGgGgDgFQgCgHAAgEQAAgGAEgEQAEgEAGAAQAGAAACACQADADACAEIAEAHQACAEAFACQAEADAIAAQALAAAGgGQAGgGAAgKQAAgHgEgFQgEgFgLgBIgFgBIgHgDQgDgDAAgDQAAgHAEgDQAFgDAHAAQAIgBAEgEQADgEAAgHQAAgGgCgEQgDgEgFgCQgEgCgFABQgJAAgEADQgFADgCAFIgGAHQgDAEgFAAQgGAAgEgDQgEgCAAgHQAAgJAFgHQAFgHAHgEQAIgEAIgCQAIgCAHAAQARABALAFQAKAGAFAIQAFAKAAAKQAAAJgFAHQgEAHgIAFQALADAFAHQAFAJAAALQAAAQgHAKQgIALgMAFQgMAFgOAAQgOAAgKgEg");
	this.shape_27.setTransform(900.3458,395.35);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#D0D1CE").s().p("AgZBCQgLgGgGgLQgGgLgCgNQgDgNAAgMQAAgZAHgQQAGgPANgIQAMgIAPAAQAQAAAMAIQAMAIAHAPQAHAQAAAZQAAAMgDANQgCANgGALQgGALgLAGQgKAHgQAAQgPAAgKgHgAgSgiQgGAMABAWQAAASACALQADAKAGAGQAFAEAHAAQAIAAAFgEQAGgGACgKQADgLAAgSQAAgWgFgMQgGgOgNAAQgMAAgGAOg");
	this.shape_28.setTransform(1049.925,332.85);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#D0D1CE").s().p("AgZBCQgLgGgGgLQgGgLgCgNQgDgNAAgMQAAgZAHgQQAGgPANgIQAMgIAPAAQAQAAAMAIQAMAIAHAPQAHAQAAAZQAAAMgDANQgCANgGALQgGALgLAGQgKAHgQAAQgPAAgKgHgAgSgiQgGAMABAWQAAASACALQADAKAGAGQAFAEAHAAQAIAAAFgEQAGgGACgKQADgLAAgSQAAgWgFgMQgGgOgNAAQgMAAgGAOg");
	this.shape_29.setTransform(1037.575,332.85);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#D0D1CE").s().p("AgZBCQgLgGgGgLQgGgLgCgNQgDgNAAgMQAAgZAHgQQAGgPANgIQAMgIAPAAQAQAAAMAIQAMAIAHAPQAHAQAAAZQAAAMgDANQgCANgGALQgGALgLAGQgKAHgQAAQgPAAgKgHgAgSgiQgGAMABAWQAAASACALQADAKAGAGQAFAEAHAAQAIAAAFgEQAGgGACgKQADgLAAgSQAAgWgFgMQgGgOgNAAQgMAAgGAOg");
	this.shape_30.setTransform(1025.275,332.85);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#D0D1CE").s().p("AgPAcQgBAAAAAAQAAgBAAAAQgBgBAAAAQAAgBAAAAQAAgEADgCIAHgCQAEgCADgEQADgEAAgHIgDABIgCAAQgHAAgEgDQgEgFAAgGQAAgHAFgFQAFgFAHABQAFgBAEAEQAFADACAGQACAGAAAGQgBAKgCAGQgDAGgFAFIgEADIgGADQgEACgDAAQgDAAgCgCg");
	this.shape_31.setTransform(1016.175,339.8);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#D0D1CE").s().p("AgZBCQgLgGgGgLQgGgLgCgNQgDgNAAgMQAAgZAHgQQAGgPANgIQAMgIAPAAQAQAAAMAIQAMAIAHAPQAHAQAAAZQAAAMgDANQgCANgGALQgGALgLAGQgKAHgQAAQgPAAgKgHgAgSgiQgGAMABAWQAAASACALQADAKAGAGQAFAEAHAAQAIAAAFgEQAGgGACgKQADgLAAgSQAAgWgFgMQgGgOgNAAQgMAAgGAOg");
	this.shape_32.setTransform(1006.775,332.85);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#D0D1CE").s().p("AALBGQgDgFAAgGIAAgVIgxAAQgGAAgDgCIgFgFIgCgGIABgHIADgGIA9hOQACgDAEgBQADgCAEAAQAIAAAEAEQAEAEgBAGIAABKIALAAQAFAAADADQADACAAAGQAAAFgDADQgDADgFAAIgLAAIAAAVQABAGgEAFQgDADgIAAQgHAAgEgDgAgeAQIAmAAIAAg0IAAAAg");
	this.shape_33.setTransform(994.325,332.85);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#656765").s().p("AAYAvIgwhJIAABJIgMAAIAAhdIANAAIAwBJIAAhJIAMAAIAABdg");
	this.shape_34.setTransform(1044.875,495.575);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#656765").s().p("AgWAqQgLgGgGgLQgEgLAAgNQAAgWAMgNQANgNASAAQANAAAKAGQALAGAFALQAGALAAANQAAAOgGAMQgGALgLAGQgKAFgMAAQgMAAgKgGgAgWgcQgJAJAAAUQAAARAJAKQAJAKANAAQAOAAAJgKQAJgKAAgSQAAgKgEgJQgEgIgHgFQgIgFgJAAQgMAAgKAJg");
	this.shape_35.setTransform(1035.1,495.575);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#656765").s().p("AgFAvIAAhdIALAAIAABdg");
	this.shape_36.setTransform(1028.225,495.575);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#656765").s().p("AgFAvIAAhSIgfAAIAAgLIBJAAIAAALIgfAAIAABSg");
	this.shape_37.setTransform(1022.4,495.575);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#656765").s().p("AAdAvIgKgdIgmAAIgLAdIgMAAIAjhdIAMAAIAnBdgAgGgSIgKAaIAfAAIgKgYIgFgUQgCAJgEAJg");
	this.shape_38.setTransform(1015.05,495.575);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#656765").s().p("AgFAvIAAhdIALAAIAABdg");
	this.shape_39.setTransform(1008.875,495.575);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#656765").s().p("AgGAvIgkhdIAOAAIAYBDIAEAPIAFgPIAZhDIANAAIglBdg");
	this.shape_40.setTransform(1002.675,495.575);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#656765").s().p("AAdAvIgLgdIglAAIgKAdIgOAAIAkhdIANAAIAmBdgAgGgSIgKAaIAfAAIgKgYIgFgUQgCAJgEAJg");
	this.shape_41.setTransform(995,495.575);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#656765").s().p("AgMAQIiFgCQhegCgZgCIABgaIECAEIABAAIEMAAIABAXQgcAChvACIhuACIgcgBg");
	this.shape_42.setTransform(1023.032,416.9582,0.5303,0.5303);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#656765").s().p("AivASQiAgCgsgDIABggIFcABIAAAAIFZAAIABAcQgyACh5AEIiyAEIiugCg");
	this.shape_43.setTransform(1022.979,413.6218,0.5303,0.5303);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#656765").s().p("AjsASQiigBhAgjQFXAABxABQBugBFnAEQhAAginAAQi0gFg2AAIAAgBQiAAHhTAAIgXgBg");
	this.shape_44.setTransform(1022.979,410.1915,0.5303,0.5303);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f().s("#7C7A7A").ss(3).p("ANXEwI6uAAQgyAAgkgkQgjgjAAgzIAAlrQAAgyAjgkQAkgkAyAAIauAAQAzAAAkAkQAjAjAAAzIAAFrQAAAzgjAjQgkAkgzAAg");
	this.shape_45.setTransform(1023.2724,554.3032,0.5302,0.5302);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#302F30").s().p("AtXEwQgyAAgkgkQgjgjAAgzIAAlrQAAgyAjgkQAkgkAyAAIauAAQAzAAAkAkQAjAjAAAzIAAFrQAAAzgjAjQgkAkgzAAg");
	this.shape_46.setTransform(1023.2724,554.3032,0.5302,0.5302);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f().s("#000000").ss(5).p("ANXEwI6uAAQgyAAgkgkQgjgjAAgzIAAlrQAAgyAjgkQAkgkAyAAIauAAQAzAAAkAkQAjAjAAAzIAAFrQAAAzgjAjQgkAkgzAAg");
	this.shape_47.setTransform(1023.2724,554.3032,0.5302,0.5302);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#302F30").s().p("AtXEwQgyAAgkgkQgjgjAAgzIAAlrQAAgyAjgkQAkgkAyAAIauAAQAzAAAkAkQAjAjAAAzIAAFrQAAAzgjAjQgkAkgzAAg");
	this.shape_48.setTransform(1023.2724,554.3032,0.5302,0.5302);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f().s("#5C5C59").ss(2.5).p("AiJC0IgpgqIE8k8IApApg");
	this.shape_49.setTransform(869.3451,621.3766,0.5303,0.5303);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#A8A9A6").s().p("AiyCKIE8k8IApApIk8E8g");
	this.shape_50.setTransform(869.3467,621.3779,0.5303,0.5303);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f().s("#5C5C59").ss(2.5).p("AClClQhEBFhhAAQhgAAhEhFQhFhEAAhhQAAhgBFhEQBEhFBgAAQBhAABEBFQBFBEAABgQAABhhFBEg");
	this.shape_51.setTransform(869.2936,621.5104,0.5303,0.5303);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#A8A9A6").s().p("AikClQhFhEAAhhQAAhgBFhEQBEhFBgAAQBhAABEBFQBFBEAABgQAABhhFBEQhEBEhhAAQhgAAhEhEg");
	this.shape_52.setTransform(869.2936,621.5104,0.5303,0.5303);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f().s("#5C5C59").ss(2.5).p("AiyiJIApgpIE8E8IgpApg");
	this.shape_53.setTransform(1175.251,621.4984,0.5303,0.5303);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#A8A9A6").s().p("AiyiJIApgpIE8E8IgpApg");
	this.shape_54.setTransform(1175.2526,621.4972,0.5303,0.5303);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f().s("#5C5C59").ss(2.5).p("AikClQhFhEAAhhQAAhgBFhEQBEhFBgAAQBhAABEBFQBFBEAABgQAABhhFBEQhEBFhhAAQhgAAhEhFg");
	this.shape_55.setTransform(1175.1333,621.4442,0.5303,0.5303);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#A8A9A6").s().p("AikClQhEhEgBhhQABhgBEhEQBEhFBgAAQBhAABEBFQBEBEAABgQAABhhEBEQhEBFhhAAQhgAAhEhFg");
	this.shape_56.setTransform(1175.1333,621.4442,0.5303,0.5303);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f().s("#5C5C59").ss(2.5).p("AiFCuIgogoIEzkzIAoAog");
	this.shape_57.setTransform(1174.9212,299.087,0.5303,0.5303);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#A8A9A6").s().p("AitCGIEzkzIAoAoIkzEzg");
	this.shape_58.setTransform(1174.9212,299.087,0.5303,0.5303);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f().s("#5C5C59").ss(2.5).p("ACgCgQhCBDheAAQhdAAhChDQhDhCAAheQAAhdBDhCQBChDBdAAQBeAABCBDQBDBCAABdQAABehDBCg");
	this.shape_59.setTransform(1174.8549,299.2063,0.5303,0.5303);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#A8A9A6").s().p("AifCgQhDhCAAheQAAhdBDhCQBChDBdAAQBeAABCBDQBDBCAABdQAABehDBCQhCBDheAAQhdAAhChDg");
	this.shape_60.setTransform(1174.8549,299.2063,0.5303,0.5303);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f().s("#5C5C59").ss(2.5).p("ACuCGIgoAoIkzkzIAogog");
	this.shape_61.setTransform(869.1743,298.8086,0.5303,0.5303);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#A8A9A6").s().p("AitiFIAogoIEzEzIgoAog");
	this.shape_62.setTransform(869.1743,298.8086,0.5303,0.5303);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f().s("#5C5C59").ss(2.5).p("ACgifQBDBCAABdQAABehDBCQhCBDheAAQhdAAhChDQhDhCAAheQAAhdBDhCQBChDBdAAQBeAABCBDg");
	this.shape_63.setTransform(869.2936,298.8616,0.5303,0.5303);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#A8A9A6").s().p("AifCgQhDhCAAheQAAhdBDhCQBChDBdAAQBeAABCBDQBDBCAABdQAABehDBCQhCBDheAAQhdAAhChDg");
	this.shape_64.setTransform(869.2936,298.8616,0.5303,0.5303);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#090909").s().p("EgBjA83QmmgSmChjQrVi5punVQnjlslmn+QkRmEi3nuQiznjgknUQgOiuAAjPQAAigAIjcQARm4CyoJQDrqyG+oSQIHpoKolaQJJkqKOhSQJhhNJYB9QNMCvKvIWQJKHHFhJgQFDIJCEJfQA4EEAjGIQA5J0ixKmQjIL9n7KEQllHFoIFhQptGmrdCUQlpBJlHAAQg8AAg8gCgEgDNg8SQh9APhGAHIhGAEQgqADgbAGQg3AKhjAWIihAjIggABQgXANgWAIIgOAAQhtAehJASIg2AQQghAJgVAJIk2CNQi2BTh9BAQikBVisCAQiJBnioCYQlMEsjLEuQgyBKhKB6Ih9DMQhLChgoBMIgRAbQgKAPgFAMQipGOhRF7QhYGbANGSQAFC2AHBwQAJCiAQCEQALBYAgCJQAtC9AHAjQAeCYA+CqQAwCEBRCwQDpH8FQF5QDADXCxCgQDOC6DSCGQDaCLFNClQBCAhBsAnQCdA5AZAKQCsAtBwAiQATAEAPAHIAmAHQCXAnC4AVQCJARDKALQCtAKDJgSQCigPDRglQLniBKWm+QHllFF0nLQGkoHDiqcQCImVApm7QAomqgil1QgrnSiYm1Qi3oLklmoQlTnonMliQlHj6kpiNQj7h3lEhuQhKgZh5gZQiugkgegHIjRgnIiUgMIkcgMg");
	this.shape_65.setTransform(1022.4456,461.5038,0.5303,0.5303);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#1D1D1C").s().p("AgDADQAAgDAFgEQACABgBAHIgCABIgEgCg");
	this.shape_66.setTransform(1018.9123,355.331,0.5303,0.5303);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#B1B1AE").s().p("AghBqIAujYIAVAFIgnC8IgMAcg");
	this.shape_67.setTransform(986.7338,622.8207,0.5303,0.5303);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#B1B1AE").s().p("AgZgaQgCAcATAJIArAJQgWAEgvADQAFgnAEgOg");
	this.shape_68.setTransform(856.402,460.844,0.5303,0.5303);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#C5C6C2").s().p("AhdAuQA9gjB1g/IAJARIihBWQgDACgDAAQgIAAgMgHg");
	this.shape_69.setTransform(880.5567,541.0488,0.5303,0.5303);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#C5C6C2").s().p("AhRgVQgIgFgJgJIAGgNIC/BQIgGARIiuhGg");
	this.shape_70.setTransform(873.2785,395.6053,0.5303,0.5303);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#B1B1AE").s().p("AhVA+ICfiJIAMANIh3BrIgpAfg");
	this.shape_71.setTransform(899.077,568.5589,0.5303,0.5303);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#C5C6C2").s().p("AhogKIAEgTIDNAoIgDATg");
	this.shape_72.setTransform(863.9984,427.4226,0.5303,0.5303);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#B1B1AE").s().p("AhPBIICQiZIAPAKIgYAhIh8B4g");
	this.shape_73.setTransform(910.412,580.6893,0.5303,0.5303);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#A8A9A6").s().p("AhngGQCSgMA8gBQg5AOiRAZg");
	this.shape_74.setTransform(861.3868,477.6542,0.5303,0.5303);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#B1B1AE").s().p("AhrAZIDQg/IAHAUIi2A5IgeAAg");
	this.shape_75.setTransform(868.0286,509.909,0.5303,0.5303);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#A8A9A6").s().p("AhqgVIAGgUIDPA9IgFAWg");
	this.shape_76.setTransform(868.2938,411.5007,0.5303,0.5303);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#A8A9A6").s().p("AhXA1IAJgMQAEgIAFgDQBFgxBBgrQAFgDASAMIilB0g");
	this.shape_77.setTransform(889.1606,555.7057,0.5303,0.5303);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#A8A9A6").s().p("Ag/AHIgogIIACgRIDNAQIAAAVg");
	this.shape_78.setTransform(861.6652,444.0206,0.5303,0.5303);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#A8A9A6").s().p("AhnALIDLgrIAFALIgXARIi2Alg");
	this.shape_79.setTransform(863.7465,493.9473,0.5303,0.5303);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#B1B1AE").s().p("AgsBnIBGjUIATAFIg3C4QgFAJgOAVg");
	this.shape_80.setTransform(969.3403,617.9818,0.5303,0.5303);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#B1B1AE").s().p("AhKBUIAog9IBchzIARANIiGCsg");
	this.shape_81.setTransform(923.5764,592.011,0.5303,0.5303);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#B1B1AE").s().p("Ag3BSQAihJA1hpIAFgEIAGgDIANAIQhCCDgkBDQgMgPADgGg");
	this.shape_82.setTransform(953.6146,610.9555,0.5303,0.5303);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#B1B1AE").s().p("AADASQgygBg8geQBjgFB0ABQgvAjg3AAIgDAAg");
	this.shape_83.setTransform(864.7541,460.1992,0.5303,0.5303);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#D3D8D1").s().p("AhnAYIgvgKQgUgJAFgdQApgCAbADQA/AeAzACQA6ABAzgiQAggHAHAPQAGAMgJAfQirAAhegDg");
	this.shape_84.setTransform(864.0376,460.6726,0.5303,0.5303);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#CCCDCA").s().p("AinAtIEFh0IA4gVQARAYABAKQABARgbAMIkgB6g");
	this.shape_85.setTransform(876.1972,524.7703,0.5303,0.5303);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#CCCDCA").s().p("Ah3CNIDAk2IAvAcIi/E3g");
	this.shape_86.setTransform(939.843,599.2096,0.5303,0.5303);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#C5C6C2").s().p("AA4g1IAOAUQhlBAgmAWQAngjBWhHg");
	this.shape_87.setTransform(1156.1742,365.4849,0.5303,0.5303);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#A8A9A6").s().p("AhShAIAZgXICMCbIgUAUg");
	this.shape_88.setTransform(911.34,340.6409,0.5303,0.5303);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#B1B1AE").s().p("AhMhEIANgPIB6CBIATAdIgLAJg");
	this.shape_89.setTransform(1133.9286,580.8351,0.5303,0.5303);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#B1B1AE").s().p("ABABFQgHgBgCgCQhKg+g6gxQgGgFAIgTICcCBIgHAKIgKgBg");
	this.shape_90.setTransform(1145.5598,568.612,0.5303,0.5303);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#B1B1AE").s().p("AhdgjIAKgTICwBcQABAGgEALg");
	this.shape_91.setTransform(1163.6827,541.1563,0.5303,0.5303);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#B1B1AE").s().p("AhWgtQABgFADgGIAEgFQBJAuBcA9IgLAQIiihrg");
	this.shape_92.setTransform(889.6511,366.5974,0.5303,0.5303);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#B1B1AE").s().p("AhPBFICRiXIAOALIiQCZg");
	this.shape_93.setTransform(1133.1199,340.906,0.5303,0.5303);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#C5C6C2").s().p("AhfAfIC1hNQAGAFAEALIi3BNg");
	this.shape_94.setTransform(1170.8367,395.9102,0.5303,0.5303);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#A8A9A6").s().p("Ag2gbIgggiIALgNICjCGIgLAPg");
	this.shape_95.setTransform(899.5941,353.275,0.5303,0.5303);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#B1B1AE").s().p("AhFhNIARgNIBZB3IAhA1IgNAJg");
	this.shape_96.setTransform(924.0801,329.823,0.5303,0.5303);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#B1B1AE").s().p("AhlgSQAGgPAEgEIDBA3IgGAUg");
	this.shape_97.setTransform(1176.776,510.1344,0.5303,0.5303);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#B1B1AE").s().p("AhKAzQABgJADgCQBAg4BDg4QACgBAHADQAFADAFAFIifCHIAFgWg");
	this.shape_98.setTransform(1144.6802,353.7801,0.5303,0.5303);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#B1B1AE").s().p("AhCBNQBVh2AjguQAFADAFAFQAEAFgBABQg6BRg7BQg");
	this.shape_99.setTransform(1119.9471,330.0483,0.5303,0.5303);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f("#C5C6C2").s().p("AhqAKIC5gmIAaACIACAQIjRAng");
	this.shape_100.setTransform(1180.4217,427.5552,0.5303,0.5303);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#B1B1AE").s().p("AgmBcIA9jIIAKABIAFAJQACAGgBAEQgdBggaBTQgEAPgEACIgDABQgFAAgGgRg");
	this.shape_101.setTransform(1073.9738,305.0172,0.5303,0.5303);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f("#A8A9A6").s().p("AhlgJIAAgNQASgFAJgBICwAjIgFAWg");
	this.shape_102.setTransform(1180.7664,494.0003,0.5303,0.5303);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#B1B1AE").s().p("AA8ATQhcgIgugFQgQABgFgDQgKgDAOgTIDHAUIgBARg");
	this.shape_103.setTransform(1183.3096,477.2432,0.5303,0.5303);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f("#B1B1AE").s().p("AggBuIAvjfIASAFIgtDdg");
	this.shape_104.setTransform(1056.8909,300.551,0.5303,0.5303);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#B1B1AE").s().p("AgrhdQAGgGAOgFIBEDKIgVAHIhDjGg");
	this.shape_105.setTransform(1074.9075,618.2337,0.5303,0.5303);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#B1B1AE").s().p("AgihtIAUgGIAxDjIgSAEg");
	this.shape_106.setTransform(987.2906,300.6041,0.5303,0.5303);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#B1B1AE").s().p("AgVBsIADgZIAXjDIALASQAGALAAAJQgEA6gNB4QgNAJgHAAQgFAAgBgFg");
	this.shape_107.setTransform(1004.1282,626.1035,0.5303,0.5303);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#A8A9A6").s().p("AhbgtIAPgVICoB8QgEAGgFACQglgWiJhZg");
	this.shape_108.setTransform(1155.0474,555.2222,0.5303,0.5303);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#A8A9A6").s().p("AhLhPIAPgNIBGBUIBCBYIgQANg");
	this.shape_109.setTransform(1120.8438,592.0772,0.5303,0.5303);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#A8A9A6").s().p("Ag3hiIAUgIIBbDMIgUAJg");
	this.shape_110.setTransform(954.1608,311.7534,0.5303,0.5303);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#B1B1AE").s().p("AgzBmIADgfIBRixIATAKIhaDLg");
	this.shape_111.setTransform(1090.3522,311.6473,0.5303,0.5303);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#B1B1AE").s().p("AgghMQgCgMAAgWQAFgBAFABQAHABAAADIA0DTIgWAGIgti7g");
	this.shape_112.setTransform(1057.7129,623.0726,0.5303,0.5303);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#B1B1AE").s().p("AgshnIARgGQAVArATA9IAgBrIgSAIg");
	this.shape_113.setTransform(970.2815,305.1911,0.5303,0.5303);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#B1B1AE").s().p("AhmgFQCIgKBFgCQgqATgXADIhFAHIhFAGg");
	this.shape_114.setTransform(1182.8875,444.2195,0.5303,0.5303);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#A8A9A6").s().p("AABBrQACgIgDgKQABgCAAgEIgDgPQgCgIgCgFIgCgLQgBgIABgIQACgJgDgJIgMg8IgEg/IASAJQAJAEAAAFQAMBJAMB5QAAAFgXAKQgGgBAEgGg");
	this.shape_115.setTransform(1004.3661,297.4754,0.5303,0.5303);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#A8A9A6").s().p("AhtAVQBXgdB+ggIAGAPIhLAbIiJAng");
	this.shape_116.setTransform(1176.2987,411.5272,0.5303,0.5303);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#B1B1AE").s().p("Ag5hhIAWgJIBdDMIgRAJg");
	this.shape_117.setTransform(1090.909,611.0616,0.5303,0.5303);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#A8A9A6").s().p("AgFADIgOhuQAGgCAIABQAHAAAAACQATCIgBBQQgQgtgJg+g");
	this.shape_118.setTransform(1039.7258,626.3306,0.5303,0.5303);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#A8A9A6").s().p("AgMgBQAAgKgDgHIgBgkQAHgfAGgPQACgEARgLQADALACAdQgMBkgHAvQgCAPgVAdQABgvAIhGg");
	this.shape_119.setTransform(1039.6433,297.6742,0.5303,0.5303);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f("#D1D2CE").s().p("AgcCxIgBioIAAiyQAfgMAOAIQAOAIgDAgIgBAxIAEDQIgIA1g");
	this.shape_120.setTransform(1022.2101,623.6325,0.5303,0.5303);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#CCCDCA").s().p("AgcCuQgDgNgBgSIABi5IABgoQAAgVgBgNQgJhEA9ALQAEABABAFIAHFWg");
	this.shape_121.setTransform(1021.9971,299.4731,0.5303,0.5303);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f("#CCCDCA").s().p("AhEgGIheg0QAHgbAGgJQAKgQAdARQAEABACACIDdB2QAKAKAcAQQATARgZAfQhKgiiPhKg");
	this.shape_122.setTransform(883.5361,382.4305,0.5303,0.5303);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#C5C6C2").s().p("AioAcIAAg3IFRAAIAAA3g");
	this.shape_123.setTransform(1180.8592,460.6584,0.5303,0.5303);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#CCCDCA").s().p("AimA7IEzinIAaAvIk1Cpg");
	this.shape_124.setTransform(1160.7745,382.4806,0.5303,0.5303);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#C5C6C2").s().p("AimgsQADgPALglIE/CMIgQA1QjphmhUgng");
	this.shape_125.setTransform(1168.2251,524.7041,0.5303,0.5303);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f("#CCCDCA").s().p("AhviHIAtggICjEQQASAegEAIQgEAJgmAQg");
	this.shape_126.setTransform(940.402,322.9027,0.5303,0.5303);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#CCCDCA").s().p("ABQCqIjAk1IAsgiIBbCVQA1BUAkA9QAEAGgHASIgLAdg");
	this.shape_127.setTransform(1104.1668,599.2096,0.5303,0.5303);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f("#CCCDCA").s().p("AhuCNICzk0QAgAJAHANQAJAQgUAaIieEPg");
	this.shape_128.setTransform(1103.5509,322.9425,0.5303,0.5303);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#1B1B1A").s().p("AgEAFQgBgEAHgFQACAAABAHQAAAAgBABQAAAAgBABQAAAAAAAAQgBAAAAABIgGgBg");
	this.shape_129.setTransform(1156.7279,593.8537,0.5303,0.5303);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#1B1B1A").s().p("AgEAIQAEgLACgFQACAEABANg");
	this.shape_130.setTransform(843.2376,412.2431,0.5303,0.5303);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#1D1D1C").s().p("AgDgJQAFAEAFAKQgEADgJACIADgTg");
	this.shape_131.setTransform(1194.766,388.4994,0.5303,0.5303);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#1D1D1C").s().p("AAMgJQgIAKgPAJQAJgLAOgIg");
	this.shape_132.setTransform(1086.2424,640.307,0.5303,0.5303);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#1D1D1C").s().p("AgJgbQAJAKAKAXQgEAHgNAPQgDgmABgRg");
	this.shape_133.setTransform(1203.1379,415.5574,0.5303,0.5303);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#1D1D1C").s().p("AgYACQASgIAKgHQAKgBALAFQgPAKgcANg");
	this.shape_134.setTransform(1070.1747,275.8753,0.5303,0.5303);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#1D1D1C").s().p("AgMAJQgFgIATgRQAHAKAFAXQgVAAgFgIg");
	this.shape_135.setTransform(1207.2013,441.409,0.5303,0.5303);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f("#212120").s().p("AgLAMQgHgMABgaQAOAQAWAlQgVAAgJgPg");
	this.shape_136.setTransform(1186.1612,369.3958,0.5303,0.5303);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#090909").s().p("EgBWA1bQlzgQlThWQp8ijojmcQmok/k6nAQjvlTihmzQidmrggmYQgVkIAQmTQAPmECcnIQDQpgGGnPQHIoeJUkvQICkFI+hJQIYhDIOBtQLkCaJcHVQICGPE2IWQEbHJB0IVQAcCBAVCcQAQB5APCmQAyIpibJSQiwKfm+I2Qk4GNnJE2QoiFzqDCCQk8BAkgAAQg0AAg0gCgEgC0g07IirAUIg9AEQglACgYAFQgyAJhWATIiMAfIgdABQgSAKgVAIIgNABIifApIgwAOQgdAIgSAJIkQB7QieBIhwA5QiQBKiWBxQh5BbiTCFQklEJixEHQgsBBhBBsQhYCRgWAhQhCCOgjBDIgPAXQgJAOgEAKQiUFehHFMQhNFqALFgQAFCiAFBgQAICPAOBzQAKBNAcB4QAoCoAGAdQAaCFA3CVQAqBzBHCcQDMG+EoFLQCoC9CbCMQC1CjC4B2QC7B3EpCUQA5AcBgAjQCCAvAdAMQCnAsBTAZQATAEALAGIAhAGQCFAiChATQB6APCwAKQCYAICwgQQCNgNC5ggQKMhyJFmHQGpkdFHmTQFxnIDGpLQB3lgAlmIQAjlygelLQglmaiGl/QignLkCl0QkomsmVk3QkcjakIh+QjghqkZhfQhAgWhrgVQiXgfgcgHQhagShdgRIiCgKIj6gKg");
	this.shape_137.setTransform(1022.4594,461.4985,0.5303,0.5303);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f("#1B1B1A").s().p("AACgHQADAGgGAKQgDgJAGgHg");
	this.shape_138.setTransform(1189.0124,549.389,0.5303,0.5303);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#1B1B1A").s().p("AACgIQADAHgFAKQgEgJAGgIg");
	this.shape_139.setTransform(1189.55,548.3152,0.5303,0.5303);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f("#1B1B1A").s().p("AACgHQADAGgGAKQgDgJAGgHg");
	this.shape_140.setTransform(1188.4634,550.4496,0.5303,0.5303);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#1B1B1A").s().p("AACgHQACAGgFAJQgDgIAGgHg");
	this.shape_141.setTransform(1187.912,551.4836,0.5303,0.5303);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f("#1D1D1C").s().p("AgDgIQAHADAEAHQgFAEgKADQABgLADgGg");
	this.shape_142.setTransform(1180.8062,357.451,0.5303,0.5303);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#1D1D1C").s().p("AgFgOQAFgCAGAAIAFAFQgGALgOARQgEgPAIgQg");
	this.shape_143.setTransform(1156.6618,595.0601,0.5303,0.5303);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f("#1D1D1C").s().p("AgLALQgCgDgBgCIgBgJIAfgJQgFAMgRAMIgBABQgBAAAAgBQgBAAAAAAQgBAAAAAAQgBgBAAAAg");
	this.shape_144.setTransform(1157.7651,593.6708,0.5303,0.5303);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#1D1D1C").s().p("AgSAJQgCgFAAgMQASABAXALQgHADgXACIgGAAIgDAAg");
	this.shape_145.setTransform(1088.1382,279.8631,0.5303,0.5303);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f("#1B1B1A").s().p("AAHgUQgCATgLAWQAEgYAJgRg");
	this.shape_146.setTransform(1192.0218,543.2642,0.5303,0.5303);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#1B1B1A").s().p("AgLgIQAEgJAVAHQgGAKgSAOQgFgQAEgGg");
	this.shape_147.setTransform(1136.5684,613.2208,0.5303,0.5303);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f("#1B1B1A").s().p("AgMgGQAOgDALACQgBAIgIAIQgFgEgLgLg");
	this.shape_148.setTransform(1160.1116,590.9885,0.5303,0.5303);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#1B1B1A").s().p("AgNgHQAFgKAYAAQgFAPgQAUQgNgRAFgIg");
	this.shape_149.setTransform(1174.8628,572.6554,0.5303,0.5303);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f("#1B1B1A").s().p("AAOgUQgCAQgOAZQgegfAugKg");
	this.shape_150.setTransform(1190.1475,546.5652,0.5303,0.5303);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#1B1B1A").s().p("AgTgTQACgDAMgCQAPAVAKAcQgTgQgUgcg");
	this.shape_151.setTransform(1192.3665,379.6834,0.5303,0.5303);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f("#1B1B1A").s().p("AgRgNQAHgPAeAQQgOAQgWARQgEgbADgHg");
	this.shape_152.setTransform(1138.9921,611.1307,0.5303,0.5303);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#1B1B1A").s().p("Ag0gPQANgEASgBQAuAQAaAKQACAGgBAJQg0gNg0gXg");
	this.shape_153.setTransform(1090.5527,281.2883,0.5303,0.5303);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f("#1B1B1A").s().p("AAfgcQgTAZgmAgQgTgxBMgIg");
	this.shape_154.setTransform(1143.4186,607.5352,0.5303,0.5303);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#1B1B1A").s().p("AgSARQgEgNADgFQAFgJAMgJIAXgPQgIAagXAsIgIgTg");
	this.shape_155.setTransform(1186.3534,553.976,0.5303,0.5303);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f("#1B1B1A").s().p("AgTgJQAPgYAkgUQgXAwglA7QgJgkASgbg");
	this.shape_156.setTransform(1182.8463,560.3925,0.5303,0.5303);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#1B1B1A").s().p("AghADQAGgGAQgKQAIgHAPgFIAagGQgXAbgnAkQgUgQALgNg");
	this.shape_157.setTransform(1147.5789,603.7038,0.5303,0.5303);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f("#1B1B1A").s().p("AgTgMQAVgdAlgHQgfAtguA0QgCgiAVgbg");
	this.shape_158.setTransform(1165.1955,585.5414,0.5303,0.5303);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f("#1B1B1A").s().p("AgUgGQATgiAigPQgUAsgrBDQgJgeATggg");
	this.shape_159.setTransform(1177.7584,568.5324,0.5303,0.5303);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f("#1B1B1A").s().p("Ag+A4QAjgvBKhcQACgCAPAEQgpBAhNBmQgNgXAFgGg");
	this.shape_160.setTransform(1170.6858,578.2071,0.5303,0.5303);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f("#1D1D1C").s().p("AAMAzQgPgbgWghIg9h8QgKgUgFgmQBuC/BdC7QgHAEgHABIhMiNg");
	this.shape_161.setTransform(1186.5863,368.2822,0.5303,0.5303);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f("#1B1B1A").s().p("AkFBeQAJgNAJgDQAggOAxgRIBWgeIAdgSIDphZQApgPAxgJQjkBjlDCCIAOgVg");
	this.shape_162.setTransform(1089.5302,640.0286,0.5303,0.5303);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f("#1B1B1A").s().p("AkUCjQADgLAGgEICwhmQBtg/BBgoQAjgWAzgmIBTg+QAIgFAVAGQjyDJk/CgIAEgUg");
	this.shape_163.setTransform(1119.7964,624.2346,0.5303,0.5303);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f("#1D1D1C").s().p("AMGKpQgNgWgHgJIhfiKQg5hUgsgwQjYjujhjRQh5h0jTiXQgughhIgnIh6hCQi+hphOgpQgggKgQgGQgcgMgKgcQgBgLAAgEQBLAmCXBJQCHBCBYAzQIIEtGwIUQAxA8A/BdIBsCgQgKAFgIAAQgLAAgIgJg");
	this.shape_164.setTransform(1136.3912,318.2997,0.5303,0.5303);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f("#1B1B1A").s().p("AikXGQgCgQAEgJQC9nDBFnXQA1lngHkXQgBgygGhOIgLiFQgDgXgFgRIhHnNQgHgRgLgWQgMhogriGIhVjrIgMgTQgMhAgCgmQDRHZBBIGQBqNRj+MNQgaBRgsBwQgZA/gzCBIgFgag");
	this.shape_165.setTransform(1201.3514,462.1565,0.5303,0.5303);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f("#1B1B1A").s().p("EANtA4yQgKgCgNABQhfgJg0gJQgLgDgMAAQkZgekjhhQtjkgpzqUQnen3j/qEQlbtsBmuUQCMzgNRt+QMLs0RXjZQBZgRB8gOQBIgICTgOQAMABAKgDQFRgcG3BIQE9AzE7B+QADALAAAKIkhhdQgMgGgLgCIkXg6QilghhygNQhpgLiWAAQisADhVAAQiSgBi4AeQhGALkAA0QgOACgXAHIgsANIAwARIgZAGQgLADgFgBQhrgWh2BEQgdARg/APQg/APgcASIgiAKQgSAHAEAZQAAACgRAGIhLAXQgsAOgdAOQizBZhkA/QiSBci+CLQgsAhg3AuIhfBVQhsBihPBRIhbBgQgzA3giAuQi3D3hlChQgyBRg8BxIhmDHQgJARgHAiQgJAngFANQgGANgRAZQgQAXgFAOIg9CjQgiBegUBIQhyGPgQFCQgDA6gJB0QgHBoACBFQACBeAJB9IATDaQABANAJATIAPAgIAHAQQAEAJgBAGQgLBPAQBeQAKA5AgBsQAWBOAqCcQAoCIAvBbQAUAnAsBvQAmBfAgA0QAKARAVAXIAiAmQAIAKAEAPIAIAoQAEAZAJANQAqBCA9BbIBqCcIARAcQAKAQAIAKQAIAJAPALIAWAQIAWApQANAXALANQBHBZAzAyQDQDQB1BrQAbAZA0AhQBBAqARAMQAQAMBGA7QA0AsAlAWQDuCMDvB7QAwAZBGAaQAoAPBSAcQC2A/DhBJQAVAHAjAHIA+ANQAqAKApAHQJbBsJVhzIAxgMID7g5QAQgDArAFQixAwjjA3QggAHg0ADQgMAAgLAFQhWAMgzAEQgMgBgLADQhRAHgkAAQgPAAgSAEQk8gGiCgFg");
	this.shape_166.setTransform(960.6071,460.3911,0.5303,0.5303);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#40403F").s().p("EgJAA3rIAAgCQAAAAAAAAQgBAAAAgBQgBAAgBAAQgBAAgBAAIgtgGQgPgCgVgGIgDAAIg7gLQghgHgWgHQjhhIi3hAQhSgbgogPQhGgagwgZQjvh7juiNQglgVg0gsQhGg7gQgMQgRgNhBgqQg0ghgbgZQh1hqjQjQQgzgzhHhYQgKgNgNgXIgXgoIgBgCIgVgQQgPgKgIgKQgIgJgKgRIgRgcIhqicQg9hbgqhCQgJgNgEgYIgIgpQgEgPgIgKIgigmQgVgXgKgRQgggzgmhgQgshvgUgnQgvhbgoiHQgqidgWhNQgghsgKg6QgQheALhOQABgGgEgKIgHgQIgPgfQgJgTgBgNIgTjbQgJh9gChdQgChFAHhoQAJh1ADg6QAQlBBymQQAUhHAiheIA9ikQAFgNAQgYQARgYAGgNQAFgOAJgnQAHghAJgSIBmjGQA8hxAyhSQBlihC3j2QAhgtAwg1QAZgbA/hBQBYhbBihYQCEh3BGg1QC+iKCShcQBkhACzhYQAdgPAsgOIBLgXQARgFAAgCQgEgZASgIIAigKQAcgSA/gOQBAgQAdgRQB2hDBrAWQAHABAOgFQAFgBAAgFQAAgEgEgCIgKgDQgEgCAAgEQAAgFAEgBQAwgOAOgDQEAgzBGgLQC4geCSAAQBVABCrgDQCWAABpALQBzAMCcAgQBaATCzAnQAEABABAFQAAAEgEACIgOAIIAGAMQAegOASgGQABAAAAAAQAAAAABAAQAAAAABAAQABAAAAAAIEmBdIBtApQAAABABAAQABAAAAABQABAAAAAAQAAABAAAAQALAYAcALIAuAPQBPApC+BpIB6BCQBHAnAuAhQDTCXB7B0QDgDSDYDuQAsAwA5BUIBfCKQAHAIANAWQANAQAVgGQAEgCADAEQANARAFAPQAAABABABQAAAAAAABQAAAAAAABQgBAAAAABQgDAKAAAIIARgFQADACgEAFQADAmALAWIAeA+IAeBAIABADQAAAZAGANQAJAPAVAFQADABABADIBMCKQAKAPAcAhQAKALABAJQABAXAEAgIAGA0IgCANQgBACACADQACACADAAIAHAAQAEABABADIBTDnQArCDALBqIAAABQgBAOACAcQAAAEAEABQADACADgDIABAAQACgCAEABQAEABAAAEQAsEXAWCmQAAAEgCACQgRAPAEAJQADAIAUAGQAEACAAAEIAKCAQAGBKACAzQAHEYg1FnQhFHWi/HEQgDAJABAQIADAbQAAAEgFgCQgJAOgJAgQgCAKgHAGQgZAGgFAMQgEALAMARQAAAAAAAAQgBAAAAAAQgBABAAAAQgBgBgBAAQgFAHgBANQAAAAAAAAQAAABgBAAQAAAAgBAAQgBAAgBAAQgEAFgCANQAAABAAAAQgBAAAAAAQgBABAAAAQgBAAgBAAQgFAFgCAOIgEAAQgEAHgCAMQAAABAAAAQAAAAgBAAQAAAAgBAAQAAAAgBAAIgZAQQgMAJgFAJQgDAGADAMIAGAUIAAAFQgHAOgKAKIgCABQglAVgQAYQgSAbAFAlIAAAEQgNAZgNAMIgCACQglAQgTAiQgUAhAIAgQAAADgFgCQgxAAAYAnQAAABAAAAQAAABgBAAQAAAAgBAAQgBAAgBgBQgSgCgBABQhLBdgkAvQgCAEADAKIAFARQgBAEgFgCQgkAHgXAcQgXAcAAAkQAAAAAAABQAAAAAAABQAAAAgBABQAAAAAAAAQgSAZgRAOQgBAAAAABQgBAAAAAAQgBAAgBAAQAAAAgBAAIgOABQgEABgBADQgCAEACACIAFAGQADADgDAFQgNAOgKAIIgDABQgQAEgSAGIgDABIgJAMQgBAAAAAAQAAABAAAAQgBAAAAABQAAAAAAABQgCAJgBAXQhLBLgpAjIgDACIgcAGQgPAFgIAHQgQAKgGAGQgLAMAMAPQAEAGgFADQgEAEgHABQhMAIALAwQABAEgDACQgQAPgJAFQgDACgDgCQgfgNgGAOQgDAHABAeQAAAGgKAAQgWgHgGAIQgEAFACAQQABADgDADQgHAHgHADIgEAAIgRgCQgJgBgEADIhUA+QgyAmgjAWQhBAohuBAIiwBmQgGAEgEALIgHAUQgCADgEgCIgEgBQgxAIgpAQQjDBIgpAOIgBAAQgHAEgVASIgCABIhTAeQgxARgfANQgJADgKANIgRAVQgCABgFgEQgpgHgSADQinAmhXARQgUADgdAMIgBAAQkvA6kwAAQkkAAkmg2gEgGQg00Qo+BIoCEFQpUEwnIIdQmGHQjQJfQicHJgPGDQgQGTAVEIQAgGZCdGqQChGzDvFUQE6G/GoFAQIjGcJ8CiQFTBXFzAPQFNAOF3hLQKDiCIilzQHJk3E4mMQG+o2CwqfQCbpSgyopQgPingQh5QgVibgciBQh0oWkdnMQkzoSoDmQQpcnUrkiaQlGhElKAAQjJAAjNAagEg01gOKIAJACQgBgNgDgIg");
	this.shape_167.setTransform(1022.344,460.7318,0.5303,0.5303);

	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f("#E7E7E6").s().p("AgZATQgBgPAEgHQAFgKAMgMIAVgUIAIAeQAEARgEAJQgEALgPAJIgbAPIgDgbg");
	this.shape_168.setTransform(1221.7029,518.4732,0.5303,0.5303);

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#E6E6E4").s().p("AgCAAQAAAAAAAAQAAgBAAAAQAAgBABAAQAAAAABAAQACACABADQgDgBgCgCg");
	this.shape_169.setTransform(893.9853,619.4674,0.5303,0.5303);

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f("#E6E6E4").s().p("EgVBA4mQgKgEgQgCIgbgDIADgEQhAgjg+gbQgLgFgRgDIgdgGIABgEQgGgFgOgBIACgDQgRgNgvgbIgbgPQhHgogfgPQgFgCgJACIgQADIAEgCQgOgOgzgmIgdgRQgOgBgQACIAFgCQgFgJgUgOQgHgJgJgIQgVgGgWgCIAEgDQgEgGgVgLIADgEQgJgHgYgJIADgDQhGg6iThuQgCgCgFABIgJACIADgDQgmgmg8gxIgCgDIgZgSQgLABgMAKIgBgBQAAAAAAgBQAAAAAAAAQAAAAAAAAQABAAAAAAQAFgFACgNQgFgHgPgGQgFADgCAKQgDgHADgEQADg0grAMIAAAAIgFABIAFgBQgJgRgbgjQh8h/hOhMQgFgFgMgDIgUgGIAFgBQADgSgIgJIiojIIgUgbQgKgPgJgKQgCgCgIABIgNABIAFgBQgFgRgVgmIhGhmIhDhqIgMgTQgeg1gSgZQgCgDgJACIgQACIgJgLQAZAAgCgLIgKgVQgHgOgbgxQgWgogLgZQhrj0h6kjQgMgxgJgaQksujCrvHQAYiGA0i/QA9jYAchuIAhhVQDIoQE3mfIAjgyIAhgxIgOgMIhKBVQgRghAJgVQAJgVAigOQALgEAUgLQAWgMAMgFIAdgKQAQgGAGgHQEllZFOj+QAKgHANgNIAXgWIACgCQADgCADAAQARgIAagTQACgGgEgNQAFgFAFACQAQgGAdgVIADADQAigUBJg1IAEACQANgHANgPIAFACQAHgFAIgRIABAFQAagCAZgNQAwgZBeg2QBVgvA8gZQBxgxCeg9IEUhpQGsh4GNgVQPMg2N1G6QKNFHIDJTQHrI3D0LqQFPQBjVQHQgJAqgOBYQgOBVgJArQgaAwgLAkQi3JplxILQjtFRlqFGIguApIhoBSQqoIVsCCwQmmBhmhAAQqnAAqckCgEgEXA42QElAECZAFQAQgDARAAQBKgHAqgBQAJgCAPAAQBWgMAygFQAJgDAOgBIAogFIAngHIGZhiIAKgBQFviXC8hLIADgCQADgCADAAQE3idD/jLQAKgKALgIQAPgNAOgIQADgBAIgKQAZgUAPgKQAQgQARgNQAnglAZgTQAKgKAGgEQAmglAegYIB2h2QAOgRAMgLQAPgRANgKQARgVAJgHQAEgIAJgJQAXgdARgRQA5hFAYgbIABgCQACgDADgCQBHhgA0hEIABgCQABgDACgCQARgXAJgLIAAgCQABgCADgDQAxhOAYghQANgbANgRQAphHAagmQAIgRAIgOIAjhFIAAgBIADgDIAHgQIAEgEIAGgQIABgBQAAAAAAAAQAAgBABAAQAAAAABgBQABAAAAgBIAHgPIAAgBIAEgEIAFgQIAFgFQANgbAKgQQACgKAGgKQALgcAHgLIABgCQABgDACgCIBLi+QAshxAZhPQEAsOhrtRQg/n6jPntQgKgKgDgNQgQgigIgTQiIj8hDiBQgDgCgBgEQgFgHgEgKQgQgWgKgSIhsidQhAhdgwg7QmwoVoJktQhVgxiKhFIjmhzQgvgQgdgNQgggMgNgHQlFh6kwgxQm1hIlVAaQgLACgOAAIjVAYQiAAPhVAQQxYDZsLM0QtRN+iMTgQhmOUFbNsQD/KEHeH3QJzKUNkEgQEeBfEiAjQANABALADQBfAJAzAIIAFAAQAIAAALACg");
	this.shape_170.setTransform(1022.2334,460.3834,0.5303,0.5303);

	this.shape_171 = new cjs.Shape();
	this.shape_171.graphics.f("#3C3D39").s().p("AAAgCQAAAAAAAAQAAAAAAAAQAAABABAAQAAAAAAABIAAADQgCgBABgEg");
	this.shape_171.setTransform(817.9296,440.6246,0.5303,0.5303);

	this.shape_172 = new cjs.Shape();
	this.shape_172.graphics.f("#3C3D39").s().p("AgCgPQAAAAAAgBQAAAAABAAQAAAAABAAQAAAAABAAQABAAACAGQgCAPgEAMQgBgJABgXg");
	this.shape_172.setTransform(817.3622,443.0529,0.5303,0.5303);

	this.shape_173 = new cjs.Shape();
	this.shape_173.graphics.f("#494A47").s().p("AAEgUQABASgJAXQAAgRAIgYg");
	this.shape_173.setTransform(1225.9355,545.2925,0.5303,0.5303);

	this.shape_174 = new cjs.Shape();
	this.shape_174.graphics.f("#ECECEA").s().p("ABbYgQgMgegCgWQgEgygChHIgCh4IgCgoQAAgXAFgOQAKgYgIgMQgHgJgWgIQhABGgWAZQgEAFgCAKQgEAMgCAEIgjA+IgqhMQAOhUAfh5QA0ihAKgdQATAkAdBCQAvgFALgfQALgdgTgnQgcg5gEhDQgDgxAIhNQABgHgIgNQgNgTgDgGQBXpjhhpYQgPhdgciGIgzjhIAXgVQANgNAFgKQAIgVAJghIAPg3QAGgbAIgDQAYgLAMgYQACgHAMgqQANgiADgQQAGgcgWgZQgIgKAFgcQACgOALgiQAFgOALgSIAYgfQAEAEAAAPQAFARAJAVIAAABMAAFAlTQAAGDgGFTIgLAvIgBARIgWgygAAkQXQgMAMgFAKQgFAIACAPIAFAeIAagRQAPgKAEgKQAEgKgFgRIgIgfIgVAUg");
	this.shape_174.setTransform(1219.4907,461.5599,0.5303,0.5303);

	this.shape_175 = new cjs.Shape();
	this.shape_175.graphics.f("#E7E7E6").s().p("AisAQIAPgSQAKgLAJgBQB0gCChACQAHAAAKAIIARARQh9AFinAAIg1AAg");
	this.shape_175.setTransform(1021.64,669.8175,0.5303,0.5303);

	this.shape_176 = new cjs.Shape();
	this.shape_176.graphics.f("#ECECEA").s().p("An/AjQgCgdATgGQAMgFAegCQAPgCATgIIAkgRQAeAAAzADQA2AEAXAAII1gGIAUAQQAMAJAJABQAOACAfgBQAdgBAPADQAKABALALIAVAWQiuAHi2gGIgUgSQgKgJgHAAQiigCh0ADQgIAAgLALIgTASIjpABIhSAAg");
	this.shape_176.setTransform(1022.6957,668.7995,0.5303,0.5303);

	this.shape_177 = new cjs.Shape();
	this.shape_177.graphics.f("#E7E7E6").s().p("AvdV4QmQgBixgFIgZgXQgMgMgJgBQgPgDgeABQgeABgPgCQgJgCgKgJIgSgQQPLhiMjo1QA6gpBVhDICPhxIA1gtQJWoPFHq0QAnhVA9iSQBGitAag7QAQAXAbAxIAjg+QACgEAEgMQACgKAEgFQAWgZBBhGQAWAIAHAJQAIAMgKAYQgFAOAAAXIACAoIACB4QACBHAEAyQACAWAMAfIAWA0Ig1DQQgfB8gbBSQiaHsj1IvQgDAMgMAUIg5B6IhdBtIgcATIgWAVIglAUIgaATIgSAFIg/AiIgrAPIgcAOIgWAGQgPAHgMAHIj/BfQiVA4hqAmQkQBihoAhQjWBEixAhQgQACgIADQgHAAgKACgALwDiQgPADgNABQgKAFgMADQhcAsgpBPQgqBPAVBZQAXBiBXA2QBYA2BkgWQBggWA1hRQA1hTgThiQgThKghgrQgpg0hHgSQgKgHgOgIQgNgBgPgEIg9AEg");
	this.shape_177.setTransform(1133.2127,596.5184,0.5303,0.5303);

	this.shape_178 = new cjs.Shape();
	this.shape_178.graphics.f("#E7E7E6").s().p("EgXqA94QgRgCgRAAQiygbjhhMImHiNQhhgii1hEQi9hHhZggQkohohskLIg2iCQgjhRgTgxIiRmDQhSjdg7ioQghhegih2QgVhLgliLQgIgdgEguQgDg0gDgcIAAgaIAAhcIAAhDIAAlVIAAi0IACotQAAkDgBlNIAAgiIgCgKIABimIADlaQABjPgFiIQgIjAAjjOQAfiyBCjRQC9pOEEozQBajCC6hRIGVivQAPgHAMgHIAYgGIBMgiIA1gQQAPgHAMgHIAYgGIA4gYIHGiVIAdgGIApgPID/g3QAIgEAFABQIxABI2gBIMoAAIHIACQEQABC1gDQEfgFEaBgQB7AqD9BSQAbAJAZAGIAVALQAUAHAJACIAWALIA6ATIAVAKIAdAJIAVALQASAHALADIAVAKIAdAKIGyDAQCbBHBCCOQF3MjDCLyQAHAagEAhIgZAjQgMATgFAOQgKAigDANQgFAcAIAKQAWAagFAbQgDARgOAhQgLArgDAGQgMAZgYAKQgHAEgIAaIgPA3QgJAigIAUQgFALgNAMIgYASIg6irQgjhqgWg+QkhsWpZpXQoYoYqokYQm5i2mcg8QpMhWodBYQhgAQiPAjQigAohRASQnCCFmJDrQgHAEgJAKIgOAQIgEgCQgIAGgIAQIgCgFQgMAGgQATIgBgFQgsAThGArIADAJQgQAFgdAVQgGAGgFAAQgIACgTAKQgHANgJAXQgEAEgBgFQghADgPAMIiJBuQhPBAg0AzQhSBRh7CCIjLDYIggATQgTALgMAFQgjANgJAWQgJAWARAiIhRB1QgxBGgdAuQkBGaiIGdIhEDeQgnCDgVBbQioLtB3MCQA4FoB1FEQBjEtDFFsQAKAJAEAIIAuBPIAOAWIBGBuIBFBlQATAVAbAYIgEACQAKASAkA0QAJANATAVQBLBcAgAjQAJAKARAOIAbAXIgDACQA+BDC1C6QALAHATAIIgCADQAIAIAMAKIAWAQQACAIAFAIIAOANIAHAIQANAKAMAGIABAAIABADQAFAHAJAJQAuApAfAWQADACAIgBIAIgCQgDAEAAAEQgBAFADABQB9BdBfBFQABABAGgDIAFgDIgBABQAJAIAaAJIgFACQAGAIATAKIgBAFQARANAdANQAAgPACgGQAKAJgDAIQAGAJAUAOIgDADQAGAHAZATIANAIIBPAhIgCADQAgAWBWAzIAsAWQAWAGAmAGIgDAFQAGAFARAAIgEADQBGAnBmAwQABAAAEgEIAEgDQAcAcATAGIEIBUQCaAxBwAcQBUAVCKAYQC0AeAsAJQgoAWgaAFQgeACgMAEQgVAHgBAcIjCADQnogBlQgDgEgvBAsRQhWA/gSBjQgSBjA9BQIACAIIBPA5IACANQA+AnBNgHQBNgHA8gzQA+g1AShOQARhOghhUQgVgogFgHQg4hRhjgPQgVgDgUAAQhLAAhBAugEgtWgzVQhjAQhHBaQgHAPgPAeQgMAbgFATQgVBRAlBOQAmBPBMAmQBMAlBXgSQBYgSAyg+QBDhTgNhsQgNhshVhDQg/gxhLAAQgUAAgUADgEAsugzWQhQAJg+BAQg/BBgLBWQgKBRAqBHQArBIBPAgQBpAhBZgmQBZgmAnhgQADgNAGgRQAAgIAFgNIgFhFQgDgpgJgaQgZhPhIgqQg7gjhFAAQgQAAgQACg");
	this.shape_178.setTransform(1021.6202,460.5193,0.5303,0.5303);

	this.shape_179 = new cjs.Shape();
	this.shape_179.graphics.f("#272726").s().p("AgaAjQAag0AcgpQgVA0gfBBQgDgFABgTg");
	this.shape_179.setTransform(1201.9647,621.6939,0.5303,0.5303);

	this.shape_180 = new cjs.Shape();
	this.shape_180.graphics.f("#494A47").s().p("AgIgNQAFgFAMAAQACALgIASIgKAIg");
	this.shape_180.setTransform(941.6035,249.4179,0.5303,0.5303);

	this.shape_181 = new cjs.Shape();
	this.shape_181.graphics.f("#3C3D39").s().p("AgHgKQAEgEALABQgCANgKAOQgDgHAAgRg");
	this.shape_181.setTransform(816.4846,445.9562,0.5303,0.5303);

	this.shape_182 = new cjs.Shape();
	this.shape_182.graphics.f("#545450").s().p("AgRgHQAKgEAUADQAHAHgCAIQgQACgQABQgDgFAAgMg");
	this.shape_182.setTransform(817.0001,534.308,0.5303,0.5303);

	this.shape_183 = new cjs.Shape();
	this.shape_183.graphics.f("#3A3A38").s().p("AgQAXIgBgsQANgEATAGQAGAYgJATg");
	this.shape_183.setTransform(816.9546,532.4854,0.5303,0.5303);

	this.shape_184 = new cjs.Shape();
	this.shape_184.graphics.f("#545450").s().p("AgSgLQANgEATAFQAGAKgCALIgfADQgEgHgBgSg");
	this.shape_184.setTransform(817.0025,540.3999,0.5303,0.5303);

	this.shape_185 = new cjs.Shape();
	this.shape_185.graphics.f("#545450").s().p("AgKgaQAoAPglAmQgDgQAAglg");
	this.shape_185.setTransform(816.6046,461.1622,0.5303,0.5303);

	this.shape_186 = new cjs.Shape();
	this.shape_186.graphics.f("#3A3A38").s().p("AgRArQABg9ABgWQASgHAQAEQAAA6gGAeg");
	this.shape_186.setTransform(817.0016,537.2454,0.5303,0.5303);

	this.shape_187 = new cjs.Shape();
	this.shape_187.graphics.f("#545450").s().p("AgSB/IAAh9QAPgrADgTIAHgjQADgUAFgLQAEBIgDBcQgBADADAJIAAAbQgEABgCgCQgEgGgBAAQgBAAgBAAQgBAAAAAAQgBAAAAAAQAAABAAAAIgCAkQAAAJgCAIQgHADgHAAIgDAAg");
	this.shape_187.setTransform(817.0325,438.4314,0.5303,0.5303);

	this.shape_188 = new cjs.Shape();
	this.shape_188.graphics.f("#3A3A38").s().p("AgRhNQAOgLASACQAEA9gBBwIgfABQgEg2AAhvg");
	this.shape_188.setTransform(816.9942,508.4163,0.5303,0.5303);

	this.shape_189 = new cjs.Shape();
	this.shape_189.graphics.f("#545450").s().p("AgSCoQABjuADhgQARgHAQAHQABDDgHCNIgFAAQgMAAgOgCg");
	this.shape_189.setTransform(817.0184,522.1442,0.5303,0.5303);

	this.shape_190 = new cjs.Shape();
	this.shape_190.graphics.f("#323231").s().p("AmTgNQEKgDIagBQAGAOgGASQjpADo7AAg");
	this.shape_190.setTransform(1023.0784,249.3517,0.5303,0.5303);

	this.shape_191 = new cjs.Shape();
	this.shape_191.graphics.f("#494A47").s().p("AgQC2QABgPgDgcQAAjbADh0QAQgWABgOQAAgQgUgMQAAiZADhTQAMgYADgNIADgTIAJgaQAFgCABAFQACFNgBEDQgBE7gFDuIgfAJQAAkEACiJg");
	this.shape_191.setTransform(817.0712,473.2967,0.5303,0.5303);

	this.shape_192 = new cjs.Shape();
	this.shape_192.graphics.f("#3C3D39").s().p("AoyAMIAIgdQLjAAF3ADQAHARgHAPIi7AAQpNAAlagGg");
	this.shape_192.setTransform(971.7035,249.3817,0.5303,0.5303);

	this.shape_193 = new cjs.Shape();
	this.shape_193.graphics.f("#2E2E2D").s().p("AuVGuQAKgHAJACQAHAAASgEQCvgjDWhEQBlghEUhhID+heIEBheQAMgEAPgLQAJgEAOgBQALgDARgMQAWgKAWgEQAegOAhgVQAGgDALgCQAMgGANgMQASgNATgIQALgHALgOQAPgNAOgGQAegeAfgqQAPgWAQgQQAagwAfhLIANgZQAWgYAOgLQACAJAAAPIg2BuQggBAgbApQgzBOhXA5QhFAuhpAoQpdDikxBtQhFAYhrAeIiyAxQgOAEgZARQgjAEhHAAQgGgNAEgTg");
	this.shape_193.setTransform(1151.7482,648.1553,0.5303,0.5303);

	this.shape_194 = new cjs.Shape();
	this.shape_194.graphics.f("#3C3D39").s().p("AyaJwQADgFAIgHQAHgHABgDIBLkZQAuiqAghuQCAmpDOm6QBHiXBoibQAVggAkgcQAigbAmgRQEXiAA0gWQC8hTCTg2QCfg5DshIIGNh4QAFgBAGgNQAkgGAnAHQAFAUgEAOQiiAjhfARQgPAEgcAOQgRAFgJgBQgIABgPAJQjKBDjoBJQgYAJggAQQgMAFgLAAQgJADgSALQgdALgZAFQgjAOgpAVQgMAFgLAAQgMAFgPAKImRCvQi6BRhaDCQkEIzi9JNQhCDRgfCyQgjDOAIDAQAGCPgDDHIgGFXQgHAZgHAuIgIAdIgLAdg");
	this.shape_194.setTransform(878.5597,343.378,0.5303,0.5303);

	this.shape_195 = new cjs.Shape();
	this.shape_195.graphics.f("#3C3D39").s().p("AaeTOIgEgBIABgEQgCgJgFgKIgIgTQgBgMABgJQgBgmgFgUQjCryl3siQhCiOibhHQhngvg0gaQgYgMgngNQgQgGgMgJQgSgLgfgKQhUgig5gbQgKgFgTgEQgLgEgKgHQgKgFgTgEQgNgFgIgHQgKgEgTgEQgNgEgIgHQgUgJgngKQgLgEgKgHQgLgFgSgEQgMgDgIgHQgSgIgjgIQkShXhjgiQkahgkfAFQjEADkAgCInEgFIAAggQLQAAFuAEQAPABATgEIBCgBQAFADAKAJQAHAHAFABQHfB3H8DNQCeBBErCPQCJBCBJCSQDYG2CkHrQBdEUBADUQAMApANA+IAUBpQADAIANAMQAEAOAAAgQgLAEgUAAIgKAAg");
	this.shape_195.setTransform(1136.5933,313.6407,0.5303,0.5303);

	this.shape_196 = new cjs.Shape();
	this.shape_196.graphics.f("#323231").s().p("ABzT3QAahTAfh8IA1jSQABgNADgFQAIgUAEgcIACrUQgC7+ACpUIApAAMAAAAxIQgDAFgIAIQgHAHgBAEQg8EXhnE1QhUD+iAE+QgsBrgjBQIg6BgQgdAdgHAFQD0owCansg");
	this.shape_196.setTransform(1213.5382,502.074,0.5303,0.5303);

	this.shape_197 = new cjs.Shape();
	this.shape_197.graphics.f("#3A3A38").s().p("Am4TYQgEgDgGgHQgFgHgCgBQo0i4kZhhQkZhhj1hnQjhhehskOQgkhchfjnQhUjMguh2QhCiuhdkpQgYhMgghzIg0jAQgBgCgLgEQgFg0AGg2QATgJAOAFQADAcADA0QADAuAIAdQAlCLAWBLQAiB2AhBeQA7CoBSDdICRGCQASAxAjBRIA3CCQBsELEnBoQBZAgC9BHQC2BEBgAiIGHCNQDjBNCyAcQAIACAbAAIM1ACIDGgCIFAABIFeAAIFogBIJBACQD0AACvAFIAAAfg");
	this.shape_197.setTransform(959.5161,606.8762,0.5303,0.5303);

	this.shape_198 = new cjs.Shape();
	this.shape_198.graphics.f().s("#000000").ss(10).p("ATEAAQAAD4hgDjQhdDbioCpQipCojbBdQjjBgj4AAQj3AAjjhgQjbhdioioQipiphdjbQhgjjAAj4QAAj3BgjjQBdjbCpipQCoioDbhdQDjhgD3AAQD4AADjBgQDbBdCpCoQCoCpBdDbQBgDjAAD3g");
	this.shape_198.setTransform(1021.8389,460.5259,0.5303,0.5303);

	this.shape_199 = new cjs.Shape();
	this.shape_199.graphics.f("#414141").s().p("AnaRkQjbhdioioQipiphdjbQhgjjAAj4QAAj3BgjjQBdjbCpipQCoioDbhdQDjhgD3AAQD4AADjBgQDbBdCpCoQCoCpBdDbQBgDjAAD3QAAD4hgDjQhdDbioCpQipCojbBdQjjBgj4AAQj3AAjjhgg");
	this.shape_199.setTransform(1021.8389,460.5259,0.5303,0.5303);

	this.shape_200 = new cjs.Shape();
	this.shape_200.graphics.f("#232322").s().p("EgWhA1VQqZkZoAoBQoBoAkZqZQkjqxAArxQAArxEjqwQEZqZIBoAQIAoBKZkZQKxkjLwAAQLyAAKwEjQKZEZIAIBQIBIAEZKZQEjKwAALxQAALxkjKxQkZKZoBIAQoAIBqZEZQqwEjryAAQrwAAqxkjg");
	this.shape_200.setTransform(1022.3161,463.2303,0.5303,0.5303);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_200},{t:this.shape_199},{t:this.shape_198},{t:this.shape_197},{t:this.shape_196},{t:this.shape_195},{t:this.shape_194},{t:this.shape_193},{t:this.shape_192},{t:this.shape_191},{t:this.shape_190},{t:this.shape_189},{t:this.shape_188},{t:this.shape_187},{t:this.shape_186},{t:this.shape_185},{t:this.shape_184},{t:this.shape_183},{t:this.shape_182},{t:this.shape_181},{t:this.shape_180},{t:this.shape_179},{t:this.shape_178},{t:this.shape_177},{t:this.shape_176},{t:this.shape_175},{t:this.shape_174},{t:this.shape_173},{t:this.shape_172},{t:this.shape_171},{t:this.shape_170},{t:this.shape_169},{t:this.shape_168},{t:this.shape_167},{t:this.shape_166},{t:this.shape_165},{t:this.shape_164},{t:this.shape_163},{t:this.shape_162},{t:this.shape_161},{t:this.shape_160},{t:this.shape_159},{t:this.shape_158},{t:this.shape_157},{t:this.shape_156},{t:this.shape_155},{t:this.shape_154},{t:this.shape_153},{t:this.shape_152},{t:this.shape_151},{t:this.shape_150},{t:this.shape_149},{t:this.shape_148},{t:this.shape_147},{t:this.shape_146},{t:this.shape_145},{t:this.shape_144},{t:this.shape_143},{t:this.shape_142},{t:this.shape_141},{t:this.shape_140},{t:this.shape_139},{t:this.shape_138},{t:this.shape_137},{t:this.shape_136},{t:this.shape_135},{t:this.shape_134},{t:this.shape_133},{t:this.shape_132},{t:this.shape_131},{t:this.shape_130},{t:this.shape_129},{t:this.shape_128},{t:this.shape_127},{t:this.shape_126},{t:this.shape_125},{t:this.shape_124},{t:this.shape_123},{t:this.shape_122},{t:this.shape_121},{t:this.shape_120},{t:this.shape_119},{t:this.shape_118},{t:this.shape_117},{t:this.shape_116},{t:this.shape_115},{t:this.shape_114},{t:this.shape_113},{t:this.shape_112},{t:this.shape_111},{t:this.shape_110},{t:this.shape_109},{t:this.shape_108},{t:this.shape_107},{t:this.shape_106},{t:this.shape_105},{t:this.shape_104},{t:this.shape_103},{t:this.shape_102},{t:this.shape_101},{t:this.shape_100},{t:this.shape_99},{t:this.shape_98},{t:this.shape_97},{t:this.shape_96},{t:this.shape_95},{t:this.shape_94},{t:this.shape_93},{t:this.shape_92},{t:this.shape_91},{t:this.shape_90},{t:this.shape_89},{t:this.shape_88},{t:this.shape_87},{t:this.shape_86},{t:this.shape_85},{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	// aircraft_mc
	this.aircraft_mc = new lib.aircraft_mc();
	this.aircraft_mc.name = "aircraft_mc";
	this.aircraft_mc.setTransform(488.35,217.65,0.8626,0.8626,0,0,0,484.6,190.5);

	this.timeline.addTween(cjs.Tween.get(this.aircraft_mc).wait(1));

	// aircraft_svg
	this.shape_201 = new cjs.Shape();
	this.shape_201.graphics.f("#35322B").s().p("AANDtIgZgLQgEgCAAgFIAAgFQAQAHAFgsQACgTgBgkQgBgnABgQIgTBJQgBAIgMAQQgMASAAACQgBAFAXAZQgmgfgQgZQgTgcgHguQATAFAZgWQASgRAMgXQAoAMACgBQAZgCABguQAAgtgRgLQgTgMgcAeQgZAYgHAXQAIACAJAMIALAOIgmAPQgXAKgSgCQACAFADAdQgOgFgJhOQgIhCADgeQADgmAIgWQAGgPAXgjQgFARAUAnQAQAgARAUQgCgOgOgwQgLgmABgZQgDgEgJAJIgJAJQAIgQAIgJIAHgGQAFgFgBgHQAbgCANAAQATABAUAHQgJAggCAqQgBAXABAzIAiiDIAFABQAEABACACQAGAEAAAJIgdByIAuhVIALAcQgOAJgJATQgJARgCASIAtgoIAGAXIgzA2QAvgKAKgbQADAWAAAQIgDAkQgEgHgbAAQgaAAAAAEIA5AIIAGAIQAEAGABAIIg5gDIA5AaQACAcgCAdQgSgngmgKIAzA8IAAARQABAMgBAFQgMgCgKgQQgKgTgGgIQgUgbgLgFQAPAaALArIAUBGQgEAHgDAOQgGAKgQgCQAHg2gYg/IgRgiQALAbgBA2QgCA+AEAQQAAADAJgDQAKgEADABQgCAIgOAIQgNAGgKABQACgKgSgHgAglBUQgNARgIAGQgIAFgMAAQgDADAKASQAJATADAAQATgRAMgYQAMgZAAgZQgHAGgOARgAgQAsQgCAGADAEQADAFACgEQADgFgEgFQAAgBgBAAQAAgBAAAAQgBAAAAAAQgBAAAAAAIgCABgAhbALQAgAGAJgHQABgBgBgEIAAgFIgfgFQgVgDgLgKQgLAWAhAHgAA8AEQAGgDgGgBgAhMgoIAJAGQAGACAAgIIgugaQAOAQARAKgAgpg5IhChhQgDAuBFAzgAgYhKQAFgDgFgDgAhuhKQAHgDgHgDgAAvhVQgFAEAEABQAFADAFgDQAEgDgDgCIgFgCQgDAAgCACgAgehWQAGgCgGgDgAghjxQAABIAaBIQAAgJgChBQgCgtAHgdg");
	this.shape_201.setTransform(3991.5327,4101.6458);

	this.shape_202 = new cjs.Shape();
	this.shape_202.graphics.f("#FCC402").s().p("AAAADIAAgFQACABgCAEIAAAAg");
	this.shape_202.setTransform(4505.1114,4098.975);

	this.shape_203 = new cjs.Shape();
	this.shape_203.graphics.f("#FC9901").s().p("AgeAvIACgMIgCgrIACgOIgCgEIACgOIABgCIACAAQAKgEAQAAIAcgBIACAQIAAAoIgCALIgHgCQgcgNgPgFQAEAIALAKQANAMADAEIAAABIgBAAIgGACIgfAKg");
	this.shape_203.setTransform(4507.8,4103.55);

	this.shape_204 = new cjs.Shape();
	this.shape_204.graphics.f("#FC8100").s().p("AgoArIgBgJQACgIAAgDIgBgFQgBgDABgDIABgEQgCgEABgCQAQABAOgGQAKgGAPgOIAOgNQAJgIAGgEIgBAuIgVANIgXAUQgQAMgIADIgSACIADgFg");
	this.shape_204.setTransform(4515.575,4087);

	this.shape_205 = new cjs.Shape();
	this.shape_205.graphics.f("#FC9901").s().p("AAdA1QgGgBgMgUIgPgcQgHgKgFgCIgNgDQgJgCgDgGQgFgLAJgLQAHgJAJgCQAagEATAYQARAXADAjQABAbgMAAIgEAAg");
	this.shape_205.setTransform(4530.4932,4083.3129);

	this.shape_206 = new cjs.Shape();
	this.shape_206.graphics.f("#FCA101").s().p("AgFApQglgEgRAEQgBgDABgFIAAgIQgBgGABgGIABgMQAAgTABgJQACgEgBgCQATgJANAAQAQgBANAOQAHAIAOAVQAMATAJAHIAMAHIABABIAAABQgBACgLADQgKADgPAAQgNAAgPgCg");
	this.shape_206.setTransform(4526.775,4089.5254);

	this.shape_207 = new cjs.Shape();
	this.shape_207.graphics.f("#FC8100").s().p("AgFA+IgQgFIgVgIIABgLIAAgoIgBgQQAcgCAQgPIAHgIIAHgHQAJgHAQgHQABANAAAuIABAQQAAAZgCADIgRAYIgCABIgHABQgIAAgMgDg");
	this.shape_207.setTransform(4515.05,4100.6917);

	this.shape_208 = new cjs.Shape();
	this.shape_208.graphics.f("#FCB002").s().p("AhRBDQgBgEACgEQADgEAAgDQgFACAAgEIACgCIACgBIgBgDIgBgEQAAAAABAAQAAAAAAAAQAAABABAAQAAAAAAABQABAAAAAAQAAABAAAAQABAAAAAAQAAgBAAAAIABgNQAAAAAAAAQgBAAAAAAQAAABAAAAQgBAAAAABIgBACQgCABAAgKIABgDIAAgEQgBgDABgCIAEACQAEgLgIACIABgMQAAAAAAAAQABAAAAAAQAAAAABABQAAABABAAQAAABAAAAQABABAAAAQAAAAABAAQAAAAAAAAIABgLQAdAKAcgEIAQgDQAOgFAigeIAWgOIAMgGQAAACgCAEQgBAKABATIgBAYIgBAHQAAAFABADIAAAAIgQAGQgQAHgJAHQgDACgEAGIgHAHQgRAPgcACIgcABQgRAAgLAEQACgFgDgBIAAAGIgCACg");
	this.shape_208.setTransform(4512.8277,4092.775);

	this.shape_209 = new cjs.Shape();
	this.shape_209.graphics.f("#FC5F00").s().p("ABNAwQgrgUgXgHQgngMgsACQgtADgmAQIAAg5QAvgXAUgEQAjgIAjAPQAVAKBAAsQA1AkAkAHQgCAEgHABQgMADgMAAQgVAAgZgKg");
	this.shape_209.setTransform(4568.175,4091.1791);

	this.shape_210 = new cjs.Shape();
	this.shape_210.graphics.f("#FCA101").s().p("AAAASIgLgFQgCgCAAgLIACgDIgBgLQgBgHACgEQALgCAOAAIAAA3QgGgGgIgEg");
	this.shape_210.setTransform(4497.45,4077.175);

	this.shape_211 = new cjs.Shape();
	this.shape_211.graphics.f("#FC8100").s().p("AgOglIAfgLIgBBdQgRADgPAAg");
	this.shape_211.setTransform(4506.425,4112.05);

	this.shape_212 = new cjs.Shape();
	this.shape_212.graphics.f("#FC3C00").s().p("AARAdQgHgEgRgUQgQgQgMgEIgOgCQARgOAPgDQASgEAOAMQAHAHAGAPIAKAXIALAQIgJABQgMAAgLgHg");
	this.shape_212.setTransform(4601.95,4098.6497);

	this.shape_213 = new cjs.Shape();
	this.shape_213.graphics.f("#FCB002").s().p("AgjAuIgBgEIAAgEIABgFIAAgEQAAgBAAgBQAAAAAAgBQABAAAAgBQAAAAAAAAQACgCAKABIAMAAQAHgCABgEIgBgfIABgeIAAgGQgBgDADgDIASAHQALAEAIgDQAAABAAAAQAAABAAAAQgBAAAAABQAAAAgBAAQAAAAAAABQgBAAAAAAQAAABAAABQAAAAAAABIABAEIgBAkIAAAFQABADgCADIgpAPQgBAFAAAKIAAAPIgagKg");
	this.shape_213.setTransform(4495.9042,4109.675);

	this.shape_214 = new cjs.Shape();
	this.shape_214.graphics.f("#FCB901").s().p("AgEA3IgYgMIgBgCIAAgFQAAgHAFABIAKABIAJgCIgCgGIACgGIAAgLIADgJQACgHAAgDQAAgDgDgFQgDgFABgDIAAgIIAAgKIAAgGIAFgCQAGAAAJADIAPAHQgCACABAEIAAAFIgCAeIACAfQgBAFgHABIgNAAQgIAAgCABQAAABgBAAQAAAAAAABQAAAAAAABQgBABAAAAIAAAFIgBAEIABAEIAAAFg");
	this.shape_214.setTransform(4492.75,4108.7219);

	this.shape_215 = new cjs.Shape();
	this.shape_215.graphics.f("#FC9000").s().p("AgcAmIACg3IA1gZIACAAIgCBVIgGAAQgVAAgcgFg");
	this.shape_215.setTransform(4502.025,4112.6071);

	this.shape_216 = new cjs.Shape();
	this.shape_216.graphics.f("#FCB901").s().p("AgBBCQgGAAgCgDQgBgBAAgJIAAgTIABgSIgCgFQACgGAAgDIgCgGQACgXgCgCQgCgBgIACQgHADgCgCQAAAAAAgBQgBAAAAAAQAAgBAAAAQAAgBAAAAIACgEQgDgMADgGQAKgIANgFQACACgBADIAAADIAAARQAAAEAEAAIAEgBIAQAAQAJABABAJIgBASIgBAHIgDADQgBABAAAAQAAABAAABQAAAAAAABQABAAABAAQABABAAAAQABAAAAAAQABABAAAAQAAAAAAABIAAA2QAFgBgBADIAAAAQgRACgLAAIgFAAg");
	this.shape_216.setTransform(4493.4861,4082.2375);

	this.shape_217 = new cjs.Shape();
	this.shape_217.graphics.f("#FC8100").s().p("AAAAtIgagUQgCgCABgCIAAgFIABhCIABgGQAbALAbASIgCBUQgNgEgOgIg");
	this.shape_217.setTransform(4507.095,4081.2);

	this.shape_218 = new cjs.Shape();
	this.shape_218.graphics.f("#FC7700").s().p("AgKgbIAGgBIABAAIAAgBQgDgEgOgMQgLgKgEgJQAPAFAbAOIAdAKIgBBXQgUAIgaAFg");
	this.shape_218.setTransform(4509.225,4109.975);

	this.shape_219 = new cjs.Shape();
	this.shape_219.graphics.f("#FC4800").s().p("AgtAtIAAg5QARACAcgMIAtgWIABAOIgBACIAAAmIgBAEQAAABAAABQAAAAAAABQAAAAAAABQAAAAABABQgeAOgPAFQgUAHgTAAIgGAAg");
	this.shape_219.setTransform(4546.175,4087.3863);

	this.shape_220 = new cjs.Shape();
	this.shape_220.graphics.f("#FCB002").s().p("AgKBAQACgDgFABIAAg2QAAAAgBAAQAAgBAAAAQgBAAAAgBQgBAAgBAAQgBgBAAAAQgBgBAAAAQAAgBAAAAQABgBAAgBIADgDIACgHIAAgSQAAgJgKgBIgQAAIgFABQgEAAAAgEIAAgQIAAgEQABgDgCgCQATgIAPgCQAAAEAAAHIAAAKIgBAFQAAAKABADIANAFQAIAEAFAFIABADIABACQgGgBgDAKQgDAIAEADQABABAXABIAMACQAHABABAEIABBAQgggOgcACg");
	this.shape_220.setTransform(4497.75,4082.225);

	this.shape_221 = new cjs.Shape();
	this.shape_221.graphics.f("#FCA101").s().p("AgxBKQABgFgBgKQAAgKACgGIAqgPQABgCAAgDIgBgFIABglIAAgEQAAAAAAgBQAAgBAAAAQAAgBAAAAQAAAAAAgBQABAAAAAAQABAAAAAAQAAgBAAAAQAAgBAAAAQAGgDAGgKIAJgRQALgSARgHIADAAIgBAPIABAEIgBANIABAsIgCAMIg0AZIgCA4QgYgFgTgGg");
	this.shape_221.setTransform(4499.875,4107.925);

	this.shape_222 = new cjs.Shape();
	this.shape_222.graphics.f("#FCCE02").s().p("AgtBHIgBgBQADhSAsg7QACADgBAGQgBAHABACQAAABAAAAQAAAAABAAQAAAAABAAQAAAAABAAIADgCQABACgBAeQAAABAAABQAAABAAAAQABABAAAAQAAAAAAAAIANAAIAEACIADADIALAQIAEADQACACABACQABAFgCAWIAAAPQAAAKgCAGIAAAAIgbgJQgcgJgEAAQgQAAgNAUIgBACIAAgBg");
	this.shape_222.setTransform(4486.8281,4087.5063);

	this.shape_223 = new cjs.Shape();
	this.shape_223.graphics.f("#FED71B").s().p("Ag9A6QgQguACgxIABACIABgBQANgVAQAAQAEAAAdAKIAaAIQAYAIAIAEQASAIALANIgfAGQgTAEgLAGQgGADgeAbQgUASgQAAIgEAAg");
	this.shape_223.setTransform(4489.7139,4098.2841);

	this.shape_224 = new cjs.Shape();
	this.shape_224.graphics.f("#FC9901").s().p("AAIBRIgOgHIgNgHIgBhBQgBgDgHgBQgIgCgFAAQgWAAgBgBQgFgDAEgKQADgKAGACQACgBgEgEIAAg4QAZAAAfALIgBAGIgBBDIAAADQgBADACACIAaAUQAOAJANADQALADAGAAQgBADACAEIgBADQgBADABADIABAFQAAAEgCAHIABAJIgDAGIgQABQgUAAgUgHg");
	this.shape_224.setTransform(4504.7984,4083.1821);

	this.shape_225 = new cjs.Shape();
	this.shape_225.graphics.f("#FC5600").s().p("AAGAzQgGgtgCgGQgIgXgWgLQgFgDgJgCIgOgDIAAhKQAkgFAgATQAmAWAGApQADAVgHATQgJAZgBAJQAAAMAHAHQAHAFAJABIAAA6QgtgDgKhAg");
	this.shape_225.setTransform(4535.425,4080.056);

	this.shape_226 = new cjs.Shape();
	this.shape_226.graphics.f("#FC5400").s().p("AAsBUQgSgPgQgYIgLgWQgHgOgHgHQgLgJgXgLQgWgJgOgBIAChGQAkgGAfAMQAVAIAcAaIAaAdQAQASALAHIAABpIgBAAIgDAAQgRAAgVgRg");
	this.shape_226.setTransform(4537.975,4108.0164);

	this.shape_227 = new cjs.Shape();
	this.shape_227.graphics.f("#FCC402").s().p("Ag9CpQghgggPgtQASACAWgUQAegbAHgEQAKgFATgEIAegHQgKgNgRgIQgIgEgYgHQACgGAAgKIAAgPQACgWgBgFQAAAAAAgBQgBAAAAgBQAAAAgBgBQAAgBgBAAIgEgDIgLgRQgGgFgCAAIgMAAQAAAAAAAAQgBAAAAgBQAAAAAAgBQAAgBAAgBQABgegBgBIgDABQgBAAgBAAQAAAAgBAAQAAAAAAAAQAAAAgBAAQgBgCABgHQABgHgBgDQAQgUATgOQgDAGADAMIgCAEQAAABAAAAQAAAAAAABQABAAAAABQAAAAAAAAQACACAHgCQAIgDACABQACACgCAXIACAHIgCAJIACAFIgBATIAAATQAAAHACADQABACAGAAQAGABAbgDQAdgCAgAPIANAHIAPAHIgBALQAAAAgBAAQAAAAAAAAQAAAAgBgBQAAAAgBgBQAAgBAAAAQgBgBAAAAQgBAAAAgBQAAAAgBABIAAANQAIgCgFAKIgDgBQAAABAAAAQgBABAAAAQAAABAAAAQAAABAAABIABADIgBADQgBAJADAAIABgCQAAgBAAAAQAAgBABAAQAAAAAAAAQABAAAAAAIgBANQAAAAAAABQgBAAAAAAQAAAAgBAAQAAgBAAAAIgCgCIAAAEIABADIgBABQgBAAAAAAQAAAAgBABQAAAAAAAAQAAABAAAAQgBADAFgBIgCAHQgDAEABAEQgQAGgMASIgJARQgFAKgHADQgIACgMgDIgTgHIgOgHQgJgDgHABIgFACQgBAAABAFIAAALIAAAHQgBADADAFQAEAFAAADIgDALQgDAGAAADIABAMIgDAFIACAGIgJADIgKgCQgGAAAAAGIACAFQgDAAgMgKg");
	this.shape_227.setTransform(4494.55,4094.9);

	this.shape_228 = new cjs.Shape();
	this.shape_228.graphics.f("#FC3C00").s().p("AlTDAIABhqQAPAKAPgFQAPgFAHgSQAJgXgLgWQgKgSgTgJIgTgHQAggYAagLQAngQAsgDQAsgCAoALQAXAHArAVQAnAQAegJQAIgDABgCQgjgHg1gkQhAgtgVgKQgjgPgkAIQgTAEgwAWIgTAKQAAgBgBAAQAAgBAAAAQAAgBAAAAQABgBAAgBIABgEIAAgnIAAgCIAAgOQAygYAQgEQAjgJAiALQAZAHA3AsQAwAnAhACQAeACBCgfQA8gcAlAKIAbAJQAUAIAnAVQAjARAagDQgRAMgWACIhFgDQgogCgbAPQgLAGhEA8QgvApgqgDQgOgBgXgIQgZgIgMgJQgQgOgMgFQgpgUgtATQgrASgZAvQgLAUgUA8QgVAzgbACg");
	this.shape_228.setTransform(4580.475,4098.8799);

	this.shape_229 = new cjs.Shape();
	this.shape_229.graphics.f("#FC6C00").s().p("Ai3CSIARAFQATAFAJgDIACgBIARgYQACgDgBgZIAAgRQAAgugBgNIAPgGQARgEAmAFQAjAEASgFQALgEAAgBIABgCIgCAAIgLgHQgIgHgNgUQgNgVgIgHQgOgOgQAAQgMAAgTAJIgMAGIAAgtQgGADgIAIIgOANQgQAPgKAFQgOAHgQgBQgGAAgLgDIABhUIAbASQAOAHAQgKQAMgHARgUIAaghQAVgZARgMQAWgQAWgDIgBBKIAPADQAIACAFADQAXALAHAYQACAGAHAtQAKBAAtACQAVABAagHQAOgFAegOIAUgKIAAA6QgaALghAYIATAHQAUAKAJASQAMAWgJAXQgHASgQAFQgOAFgPgKQgLgGgRgTIgagcQgcgagVgJQgggMgjAHIgCBFQgYgBgTAOIglAiQgpAkgtASgAgciIQgJABgIAKQgIALAFAKQADAGAJACIANADQAEACAIAMIAOAbQANAUAGABQAQAEgCgfQgCgjgRgXQgRgVgUAAIgIABg");
	this.shape_229.setTransform(4531.2,4091.775);

	this.shape_230 = new cjs.Shape();
	this.shape_230.graphics.f("#FC3C00").s().p("AALASQgKgCgJgJIgLgJQgJgKAAgBIABAAIAOgEQAPgDANAFQASAHgFASQgDAJgIAAIgGgBg");
	this.shape_230.setTransform(4546.7293,4076.8333);

	this.shape_231 = new cjs.Shape();
	this.shape_231.graphics.f("#048F17").s().p("AhlASIAAgjIDLAAIAAAjg");
	this.shape_231.setTransform(4370.175,4022.3);

	this.shape_232 = new cjs.Shape();
	this.shape_232.graphics.f("#FFFFFF").s().p("AhlASIAAgjIDLAAIAAAjg");
	this.shape_232.setTransform(4370.175,4018.6);

	this.shape_233 = new cjs.Shape();
	this.shape_233.graphics.f("#FF9A00").s().p("AhlASIAAgjIDLAAIAAAjg");
	this.shape_233.setTransform(4370.175,4014.8);

	this.shape_234 = new cjs.Shape();
	this.shape_234.graphics.f("#048F17").s().p("AhlASIAAgjIDLAAIAAAjg");
	this.shape_234.setTransform(4271.25,3958.5);

	this.shape_235 = new cjs.Shape();
	this.shape_235.graphics.f("#FFFFFF").s().p("AhlASIAAgjIDLAAIAAAjg");
	this.shape_235.setTransform(4271.25,3954.85);

	this.shape_236 = new cjs.Shape();
	this.shape_236.graphics.f("#FF9A00").s().p("AhlASIAAgjIDLAAIAAAjg");
	this.shape_236.setTransform(4271.25,3951.05);

	this.shape_237 = new cjs.Shape();
	this.shape_237.graphics.f("#7D8066").s().p("AkVCtIgSg0QgCgFgFgEIgGgEQgLghgNgvQgOg2gCgbQgIhlAlggIAIgDQAGgBAAgIQACAAACAFQADAFACACIgMAQQgeAtAHA6QAEAdAZBIQAEAOATArIAFARIAOAlQAJAXAHANIBrgFIA8gCQAjgBAYgIIBmAAIBsgGIADADQAFACAFAAQAEAAAQgDQARgDABgCIBTlsQACgHAIgBIAPABIhcGdIoGASQgDAAgPgrg");
	this.shape_237.setTransform(3883.1456,4057.75);

	this.shape_238 = new cjs.Shape();
	this.shape_238.graphics.f("#D8AE96").s().p("AgVAlQgBgIgEgFQgCgEgBAAIgGABQgFAAgEgGQAIAAAFgGQAEgCAFgJQANgTgCgJQAAgBAAAAQAAAAAAgBQAAAAgBAAQAAAAAAgBIgBAAIgBgBIAKgCQACAYAMAIQAKAGAOgEIAJgGIACAJQgVAHgPAJQgbAUgDAAIAAAAg");
	this.shape_238.setTransform(3883.9,4058.555);

	this.shape_239 = new cjs.Shape();
	this.shape_239.graphics.f("#828282").s().p("AgXBDQgKgGAAgTIAAgGIABgEQABgHADgLIABgFIACgDIABgFIADgDIABgFIADgEQAAgEADgDIACgGIAEgEQABgEACgCIACgCIACgEIADgEQAAgDACgCIACgBIADgFIAHgGIAEgGQADgDAEACQAIADgBAJIgCAEIgEADIgCABIgCAEIgCABIgFAHIgDABIgBAFQAAAAgBABQAAAAAAABQgBAAAAAAQgBABgBAAIgCAFIgCACIgBADIgDAEIgBADQAAACgCACIgBAFIgDADIgBADQAAADgDACIAAAEIgCAFIAAADIgCAFIAAADIgBAJQAAAIADACQAAABABAAQAAAAABAAQAAAAABAAQABgBAAAAQAEgBACACQADAEgBAHQgBAHgFABIgHABQgFAAgFgDg");
	this.shape_239.setTransform(3873.1059,4065.1546);

	this.shape_240 = new cjs.Shape();
	this.shape_240.graphics.f("#B2BEBA").s().p("AgPAgIgBgCIAAgCQgBgGgEgFQgFgGgFAAIgEAAQgCgBAAgKQABgDACgCIAEgFQAGgPAFgHQAFgFAGAGIAIALQAFAGAHABQAFACAKAAQAIgBABABQACAEgBAFQgBAFgHAMQgHANgEADQgGAFgLAAQgKAAgGgEg");
	this.shape_240.setTransform(3878.8667,4056.4435);

	this.shape_241 = new cjs.Shape();
	this.shape_241.graphics.f("#828282").s().p("AgPAXQgGgIgDgDQgHgGgFAIIgEAHIgCABQgHgSAFgTIABgHQACgCADgCQAMgGASAAQAPAAAPAEIAXAIIgBARIADATIgDADIgFAGIAAAAQgOAHgOAAIgCABQgPAAgJgKg");
	this.shape_241.setTransform(3880.408,4051.8513);

	this.shape_242 = new cjs.Shape();
	this.shape_242.graphics.f("#828282").s().p("AARgUQAJgDADABIgNADQgfAKgLAgIgCAAQAMghAhgKg");
	this.shape_242.setTransform(3879.25,4046.2857);

	this.shape_243 = new cjs.Shape();
	this.shape_243.graphics.f("#FDFDFD").s().p("AATBBQgEgDgEgKQgDgKABgGQAAAAAAAAQABAAAAAAQAAAAAAAAQAAAAAAgBIAAAAQAEgBABgDIAEgFQAJgDABgCIgBgIIAAgNIABgFQAAAAAAgBQAAAAAAgBQAAAAAAgBQgBAAAAgBQgBgDgLgEQgRgIgYgDQgagCgQAHQAMghAfgJIAOgDIAAAAIANgBQAlAEASAiQASAggNAjIgCAEIAAAFIAAAAIgCABIgIALQgHAHgIADIgHABQgFAAgFgEg");
	this.shape_243.setTransform(3883.3354,4050.8205);

	this.shape_244 = new cjs.Shape();
	this.shape_244.graphics.f("#63784F").s().p("AiGCMQgBgJgGgDQgDgBAJgOQAKgQAAgDIAAgCIgCgBQgPgLAFgeIABgEIABgFIACgFIAAgEIADgEIABgFIACgEIACgFIADgEQAAgDABgDIADgDIACgEIADgDIACgFIADgDIACgFIADgDQABgDACgCIAEgFIAMgNIAAgFIAAgKQgBgGADgFIAGgJIADgFIgEgMQgCgJABgJIADgRIABgGQAAgCADgCIACgBQAQgHAaACQAYADARAIQALAFABACQABAAAAABQAAAAAAABQAAAAAAABQAAAAAAABIgBAFIAAAOIABAIQgBACgJADIgEAFQgCADgDABIAFgFIADgEIgDgUIABgQQgNgGgKgCQgOgEgQAAQgTAAgLAFQgDACgCADIgCAGQgEATAHATIACAAIAEgIQAFgHAHAFQADADAGAJQAKAJARAAQANgBAOgHQAAAAAAABQAAAAAAAAQAAAAgBAAQAAAAAAAAQgBAGADAKQAEAKAEADQAHAGAKgDQAIgDAHgHIAIgLIABgBIABABQACAHgJAKIgEADQgBADACAIIAFgBQADAAACABQACABAHAJIAJALIABACIAKADQAKAEAMAJQANAIAHAIQAKANACAQQACAQgGAQIgDAHIAAAKQgBADADASQABANgFACQgLAFglAKIjTAIQgIgCAAgIgAhTgtIgEAGIgHAHIgDAFIgCAAQgDACABAEIgEADIgCAEIgCACQgCACgBAFIgEAEIgCAEIgDAIIgDADIgBAGIgDADIgBAGIgCADIgBAFQgDAKgBAHIgBAEIAAAHQAAASAKAGQAHAFAJgCQAGgCABgHQACgHgEgEQgCgCgEABQgBAAAAABQgBAAgBAAQAAAAgBAAQAAAAAAAAIgCgFIgBgGIABgIIAAgEIACgFIAAgDIACgEIAAgEIADgFIABgEIADgDIABgFQAAgBABAAQAAgBABAAQAAgBAAAAQABgBAAAAIABgEIADgDIABgEIACgBIACgFQABAAAAAAQABgBAAAAQABgBAAAAQABAAAAgBIAAgEQABAAAAgBQABAAAAAAQABAAAAAAQAAgBABAAIAFgGIACgCIgEAGIgFAFIgDAFIgHALIgDAEIgBADIgDAEIgCAFIgCAEIgBADIgDAGIAAAEIgCAEIAAADIgCAFIgBALIABAHIAZgiIAKgOQAFgJAFgEIAGgDIAAgDQABgCAIgFIALgGIALgJIgHgGIgJgBIgLgDIgCABQgBAAAAAAQAAABgBAAQAAAAgBAAQAAAAgBAAIgDAAIACgFQABgIgIgEIgDgBQAAAAgBAAQAAAAgBABQAAAAgBAAQAAABgBAAgAgVgTQADAGABAHQABACAdgVQAPgKAVgGIgCgKIgJAFQgOAFgLgHQgMgHgBgZIgJACIAAACIAAAAQgBgBAAAAQgBAAAAAAQgBAAgBAAQAAAAgBAAIgEABIgPgBQgHgCgGgGIgJgLQgGgGgEAFQgGAHgFAPIgEAFQgCACgBAEIAAAGIACAFIADAAQAGAAAEAGQAEAFACAGIgBACIACACQAGAEALAAQALgBAFgEQAEgEAIgMQAHgMABgGQABgFgCgEQABAAAAAAQABAAAAAAQAAABAAAAQABABAAAAQABAJgNAUQgGAJgDADQgFAGgIgBQADAHAGAAIAFgBQACAAADADg");
	this.shape_244.setTransform(3883.5228,4062.9438);

	this.shape_245 = new cjs.Shape();
	this.shape_245.graphics.f("#63784F").s().p("AgEAAIALAAIAAAAIgNABQAAgBAAAAQAAAAAAAAQAAAAABAAQAAAAABAAg");
	this.shape_245.setTransform(3882.945,4043.9375);

	this.shape_246 = new cjs.Shape();
	this.shape_246.graphics.f("#766F62").s().p("AhKCbIgWgGQgNgEgIgEQgKgFAAgHIAAgCQAAgBAAAAQAAAAAAAAQgBAAAAAAQgBAAAAAAQgPgLAFgeIABgEQAAgDABgCIACgFIAAgEIADgEIABgFIACgEIACgFIADgEIABgGIADgDIACgFIADgDIACgFIADgDIACgFIADgDQABgDACgCIAEgFIAJgIIADgEIAAgFIAAgKQgBgGADgFIAGgJIADgFIgEgMQgCgJABgJIADgRIABgGQAAgCADgCQAMgjAigKQAJgCADABIABAAQAAgBAAAAQAAAAAAAAQABAAAAAAQAAAAABAAIAMAAQAkADATAiQASAhgMAjIgEAKIAAAAIAAABQACAHgJAKIgEADQgBADADAIIAFAAQACgBADABIAJAJIAIALIABADIAKACQAKAEAMAJQAOAJAGAIQAVAbgMAiIgEAHIAAAKQgCAKgVAJIggAKg");
	this.shape_246.setTransform(3883.7149,4059.425);

	this.shape_247 = new cjs.Shape();
	this.shape_247.graphics.f("#A43033").s().p("AgNAFIAAgKIAbAAIAAAKg");
	this.shape_247.setTransform(3898.925,4088.2);

	this.shape_248 = new cjs.Shape();
	this.shape_248.graphics.f("#615646").s().p("AgCAJQgCgRAEAAQAFAAgCARg");
	this.shape_248.setTransform(3893.4881,4067.675);

	this.shape_249 = new cjs.Shape();
	this.shape_249.graphics.f("#35322B").s().p("AAAgCQAEACgEADg");
	this.shape_249.setTransform(3861.7875,4067.675);

	this.shape_250 = new cjs.Shape();
	this.shape_250.graphics.f("#35322B").s().p("AgCAJQgCgRAEAAQAFAAgCARg");
	this.shape_250.setTransform(3862.2,4069.375);

	this.shape_251 = new cjs.Shape();
	this.shape_251.graphics.f("#35322B").s().p("AgMALQgIgKAMgEQAPgFADgCQADAEADAMQgEgBgMAEIgLACIgBAAg");
	this.shape_251.setTransform(3862.603,4065.1361);

	this.shape_252 = new cjs.Shape();
	this.shape_252.graphics.f("#766F62").s().p("ACZBVQiQgHhPgLQgVgDgggHIg0gMIBCgnQAigKAwgXIBOgoQAEAHAJgBIAQgDQAvgJArgLQgMA4gBAdQgBAvAUAlg");
	this.shape_252.setTransform(3823.275,4066.275);

	this.shape_253 = new cjs.Shape();
	this.shape_253.graphics.f("#A1946E").s().p("AgsATIgGghQAVADAdgCIAwgGIADARIgtAAQAAANAUgGQATgFgFATQgGgBgnACIgYAAQgOAAgBgBgAghAIIAcAAIAAgKIgcAAg");
	this.shape_253.setTransform(3900.575,4087.62);

	this.shape_254 = new cjs.Shape();
	this.shape_254.graphics.f("#A1946E").s().p("AAAgCQAEACgEADg");
	this.shape_254.setTransform(3928.8375,4075.075);

	this.shape_255 = new cjs.Shape();
	this.shape_255.graphics.f("#A1946E").s().p("AgHAEQgEgCAJgDQAHgEAEACIgHAGQgCACgDAAIgEgBg");
	this.shape_255.setTransform(3926.936,4076.0724);

	this.shape_256 = new cjs.Shape();
	this.shape_256.graphics.f("#A1946E").s().p("AgIAGQAHgJgBgCQABABAGgBQAGABgDAKgAgDgFIABAAIgBAAg");
	this.shape_256.setTransform(3932.75,4072.525);

	this.shape_257 = new cjs.Shape();
	this.shape_257.graphics.f("#A1946E").s().p("AgHARIgLgHQgEgFALgIQALgJgBgFQAPgHADAGIADAMQgDgCgGADQgFADgDAEQAAADAFAAIAHAAIgEAKQgDAGgCABIgBAAQgEAAgIgFg");
	this.shape_257.setTransform(3930.3813,4072.6311);

	this.shape_258 = new cjs.Shape();
	this.shape_258.graphics.f("#606156").s().p("AgyACQAFgGAAgDIBggGQgCAKgEAMQg0AAggAFQgNgFACgHg");
	this.shape_258.setTransform(3924.4548,4050.075);

	this.shape_259 = new cjs.Shape();
	this.shape_259.graphics.f("#7D7E77").s().p("Ag1APQAOhDADgEQADgBAUABQAWABAFgBQgCgIgTABQgXACgBgBQgFgGAFgKQAGgKALgCQAggGA1ABIgKBZIgCAPQAAAJAHAEQgWANgpAbIhJAiIARhRg");
	this.shape_259.setTransform(3921.9,4060.6);

	this.shape_260 = new cjs.Shape();
	this.shape_260.graphics.f("#615646").s().p("AAAACIgCgEIAFAAQgBAFgCAAIAAgBg");
	this.shape_260.setTransform(3903.7,4051.7579);

	this.shape_261 = new cjs.Shape();
	this.shape_261.graphics.f("#615646").s().p("AAAgCQAEACgEADg");
	this.shape_261.setTransform(3921.4875,4071.675);

	this.shape_262 = new cjs.Shape();
	this.shape_262.graphics.f("#615646").s().p("AgJAHIATgNQADAEgJAFQgHAEgEAAIgCAAg");
	this.shape_262.setTransform(3923.2471,4070.4161);

	this.shape_263 = new cjs.Shape();
	this.shape_263.graphics.f("#615646").s().p("AgIAEIAHgGQADgDAGACQAEACgJADQgFADgDAAIgDgBg");
	this.shape_263.setTransform(3931.064,4066.1308);

	this.shape_264 = new cjs.Shape();
	this.shape_264.graphics.f("#35322B").s().p("AgCgEIAIgBQgDAIgHADQgCgKAEAAg");
	this.shape_264.setTransform(3946.0192,4053.775);

	this.shape_265 = new cjs.Shape();
	this.shape_265.graphics.f("#615646").s().p("AgVAGIAogTIADAHIgnAUg");
	this.shape_265.setTransform(3927.525,4067.9);

	this.shape_266 = new cjs.Shape();
	this.shape_266.graphics.f("#35322B").s().p("AgyAWIARgLQBgg4AygRQhcA+iGA+QApgbAWgNg");
	this.shape_266.setTransform(3933.55,4060.6);

	this.shape_267 = new cjs.Shape();
	this.shape_267.graphics.f("#615646").s().p("AgCgeIAAgPQAAgHAKACIgHAyIgIAzQAAgsAFglg");
	this.shape_267.setTransform(3920.75,4042.9528);

	this.shape_268 = new cjs.Shape();
	this.shape_268.graphics.f("#615646").s().p("AgYAJQANg/ALgqQABgJACgEQACgGAJADIAAAFQAAAEgFAHQgCAHANAFQgMACgFAKQgFAKAFAGQABABAWgBQAUgCACAIQgEABgXgBQgVgCgBACQgEAEgNBDIgSBRIBJghIgnAbQgYAPgVADIAXhpg");
	this.shape_268.setTransform(3918.475,4060);

	this.shape_269 = new cjs.Shape();
	this.shape_269.graphics.f("#606156").s().p("AhOhAQATADAfABIAwABQAyADAgAIIgIAJQgFAFgEADQgKAHgNAEIgIABQgFABACAKIgGAAQgxAQhhA5g");
	this.shape_269.setTransform(3940.375,4055.25);

	this.shape_270 = new cjs.Shape();
	this.shape_270.graphics.f("#A1946E").s().p("AA8BBQgPgPgngNQgrgNgRgGIgQgGQgLgFgBgEICfhDIgBBBQgBAoAHAYg");
	this.shape_270.setTransform(3922.45,4098.925);

	this.shape_271 = new cjs.Shape();
	this.shape_271.graphics.f("#606156").s().p("AhRgFIBSACQAzABAegDIAAAFIijAGg");
	this.shape_271.setTransform(3875.275,4067.4);

	this.shape_272 = new cjs.Shape();
	this.shape_272.graphics.f("#B0AFAA").s().p("AA8AOQgEAAgPgFQgQgFgIgBIg0ACQgpACgFgEIAAgLICjgFIgGASQgFAJgKAAIgBAAg");
	this.shape_272.setTransform(3875.275,4068.8262);

	this.shape_273 = new cjs.Shape();
	this.shape_273.graphics.f("#615646").s().p("AAAgCQAEACgEADg");
	this.shape_273.setTransform(3856.0875,4058.025);

	this.shape_274 = new cjs.Shape();
	this.shape_274.graphics.f("#615646").s().p("AAAgCQAEACgEADg");
	this.shape_274.setTransform(3855.525,4059.175);

	this.shape_275 = new cjs.Shape();
	this.shape_275.graphics.f("#615646").s().p("AgBgCQAGACgGADg");
	this.shape_275.setTransform(3854.95,4060.3);

	this.shape_276 = new cjs.Shape();
	this.shape_276.graphics.f("#615646").s().p("AAAgCQAEACgEADg");
	this.shape_276.setTransform(3854.3875,4061.45);

	this.shape_277 = new cjs.Shape();
	this.shape_277.graphics.f("#615646").s().p("AgFACIACgHIAEgDQAFgDABADIgNATQgBgCACgHg");
	this.shape_277.setTransform(3857.2083,4056.0932);

	this.shape_278 = new cjs.Shape();
	this.shape_278.graphics.f("#615646").s().p("AgCALIAAgVIAFAAIAAAVg");
	this.shape_278.setTransform(3856.525,4061.725);

	this.shape_279 = new cjs.Shape();
	this.shape_279.graphics.f("#615646").s().p("AABANQgLgFADgMQADgOAIAJQAIAXgIAAIgDgBg");
	this.shape_279.setTransform(3860.9614,4073.5237);

	this.shape_280 = new cjs.Shape();
	this.shape_280.graphics.f("#B0AFAA").s().p("AgPAOQABgGAHgMQAGgNABgIIAQAXQAAAKgKAGIgRALQgFgCABgJg");
	this.shape_280.setTransform(3859.1827,4057.45);

	this.shape_281 = new cjs.Shape();
	this.shape_281.graphics.f("#615646").s().p("AAQBYIgPguIgNARQgJgSAJgQQAMgVAAgMQgGgBAAAGQAAAIgBACQgCACgJADQgJADgCgBQgHgGAKgEQALgEgCgFQgCgEgHABIgJAAQAGgKAAgPIAAgaIASgLQAKgHABgKIAEAAQAEAJALASQAJARAFAMQgEABgBAFIgBAGQgDACgQAFQgLAFAHAJQABABAMgDQAMgDAEABQAEASgCASQgBAPgHAWIgEALQgCAGgEAAIgBAAgAAKAqIAGAAQACgRgFAAQgFAAACARgAAHATQAGgCgGgDg");
	this.shape_281.setTransform(3860.9308,4066.0063);

	this.shape_282 = new cjs.Shape();
	this.shape_282.graphics.f("#35322B").s().p("AAGgaIALgDQgHAIgGAQIgJAYIgFAFIgGAGQAFgdARgbg");
	this.shape_282.setTransform(3888.05,4066.7);

	this.shape_283 = new cjs.Shape();
	this.shape_283.graphics.f("#35322B").s().p("AgBALQgCgHACgEIAEgKQgBAHABAOg");
	this.shape_283.setTransform(3886.025,4070.825);

	this.shape_284 = new cjs.Shape();
	this.shape_284.graphics.f("#B0AFAA").s().p("AgIAFQgJgUAPgDQAJgCAEARQADAPgDADQgEAEgEAAQgGAAgFgOg");
	this.shape_284.setTransform(3874.4804,4062.4734);

	this.shape_285 = new cjs.Shape();
	this.shape_285.graphics.f("#989387").s().p("AgNAzQAHgWABgPQACgRgEgTQgEgNgCgEIABgGQABgFAEgBQACAHADARQADAPAIAHQAAAFADAPQADAPgBAJIgHAAQgFAJgCACQgDACgEAAIgGgBg");
	this.shape_285.setTransform(3865.0361,4068.015);

	this.shape_286 = new cjs.Shape();
	this.shape_286.graphics.f("#7D7E77").s().p("AADAIIhSgCIgLAAQAEgIAhgCQAagDAnAAQApAAAYADIAIABIAGAEQgBAEgFABQgVACghAAIgcAAg");
	this.shape_286.setTransform(3875,4066.2393);

	this.shape_287 = new cjs.Shape();
	this.shape_287.graphics.f("#615646").s().p("Ag0AlQgDgBgGgIQgDgFgNAIQgCgFAEgGIAEgGQABgJgEgOQgDgQAAgGIAAgFIAMAAIAAAWQAFAEApgCIA0gCQAIABAQAFQAPAGAEAAQADACgBAHIgCAHQgVgGgjgBQgngBgMAIQgFADgBANQAAAHgKAAIgFAAg");
	this.shape_287.setTransform(3873.6611,4070.5682);

	this.shape_288 = new cjs.Shape();
	this.shape_288.graphics.f("#7D7E77").s().p("AAmAQQAGgQAHgGIgLADIgJgXQgEADgKAPQgIAMgGABQgDABgjgDQgmgCAAgCIAAgkQARACApgEQAkgEATAGQAPAEAFAFIAOANIgRAPIgcApIAJgZg");
	this.shape_288.setTransform(3884.65,4064.4069);

	this.shape_289 = new cjs.Shape();
	this.shape_289.graphics.f("#7D7E77").s().p("AirA/QAEgOABgGIgBgYQAAgPAEgGIAVgVIAIAAQAIAAAFgCQDBgrBEgLQAXgEALACQjfBnh4A8QgFgHADgMg");
	this.shape_289.setTransform(3821.2438,4059.1545);

	this.shape_290 = new cjs.Shape();
	this.shape_290.graphics.f("#615646").s().p("AjUBzQAEgTAAgZIAMAAQgBAGgEAOQgDANAFAHQB4g9DfhnQAkgLAKgHQAQgLAAgnQANANgLAVQgJATgSAKQgcAPg1AVQg9AYgUAJIhnAzQg+AegrASIgPAKIgGACQgEAAACgHg");
	this.shape_290.setTransform(3824.203,4056.3279);

	this.shape_291 = new cjs.Shape();
	this.shape_291.graphics.f("#615646").s().p("AACBnQhZgHhBgQIgVgFQgPgFABgHQDuh3CJg2QgZARgnARIhDAdIhPAoQgvAWgjALIhBAnIA0AMQAgAHAVADQBPALCQAHIAAAGIidgIg");
	this.shape_291.setTransform(3822.6718,4064.275);

	this.shape_292 = new cjs.Shape();
	this.shape_292.graphics.f("#989387").s().p("AhSAfIBDgdQAngQAYgRIAigFQAFAagNAKQgHAFgfAJQgiAJg3ALIgQADQgJAAgEgGg");
	this.shape_292.setTransform(3836.6964,4056.375);

	this.shape_293 = new cjs.Shape();
	this.shape_293.graphics.f("#35322B").s().p("AAABzIhGgFIAAgFIAXAAQgUglABgvQAAgeANg4QAfgIAHgGQANgKgGgbIBPDoIgZABQgVAAgZgCg");
	this.shape_293.setTransform(3845.7,4064.315);

	this.shape_294 = new cjs.Shape();
	this.shape_294.graphics.f("#606156").s().p("AgDgZQAHAHAAAVQAAAWgHABIAAgzg");
	this.shape_294.setTransform(3798.0125,4087.575);

	this.shape_295 = new cjs.Shape();
	this.shape_295.graphics.f("#606156").s().p("AgTABQgGgjAIgIQAFAIAAAhQAAAgABAAIAPAAQAPgBADAHIgMADQgIABgCACQgOgFgFglg");
	this.shape_295.setTransform(3785.213,4089.275);

	this.shape_296 = new cjs.Shape();
	this.shape_296.graphics.f("#606156").s().p("AhGAEQAFgEAEgBIALAAIA2gCQAjAAATACIAHABQACAAAEAEg");
	this.shape_296.setTransform(3790.55,4084.6);

	this.shape_297 = new cjs.Shape();
	this.shape_297.graphics.f("#615646").s().p("Ag1AKQgGAAAAgTIB3AAIAAAQIhjAAQgJADgEAAIgBAAg");
	this.shape_297.setTransform(3868.4732,4082.6278);

	this.shape_298 = new cjs.Shape();
	this.shape_298.graphics.f("#615646").s().p("AghAoQAIgKANgbIATgmQADgIACgDQACgGAJACIAFAAQAEAAABABQACACgSAmQgQAhgFAKQgBACgHAEQgFAFABAGIgDAAQgJAAgFgLg");
	this.shape_298.setTransform(3906.21,4092.3929);

	this.shape_299 = new cjs.Shape();
	this.shape_299.graphics.f("#615646").s().p("AgMABQgbgkAFgMQAAgCAEgCIAEgCQARANARAmQAUAqAIAIQgDAFgGAAIgIABQgCgLgdgqg");
	this.shape_299.setTransform(3894.7109,4092.1);

	this.shape_300 = new cjs.Shape();
	this.shape_300.graphics.f("#615646").s().p("Ag1gNQATAFAdAAIAwAAIAOACIAAAOQgggDhRAJg");
	this.shape_300.setTransform(3900.0125,4082.475);

	this.shape_301 = new cjs.Shape();
	this.shape_301.graphics.f("#35322B").s().p("AgLAGQgBgLgBgBQgHgJgDAMIgEANQhAACgCgCQgBgBABgVQAEgEBVABIBiADIAAAWIgzABQgbAAgEgXIgEAbIgFABQgKAAgEgKg");
	this.shape_301.setTransform(3871.85,4086.3019);

	this.shape_302 = new cjs.Shape();
	this.shape_302.graphics.f("#B0AFAA").s().p("AmVAiQgCgJAGgQQAGgPAHgFQACgBAJgCIAMgDQAhgQAQgFQAPgEAmgDIAAAcIgjAAIgkAAIgNAAQgIAAABAGIBeAAQAFAAACgLQADgLgCgGQAyAVAzgIQAggFA5gYQA6gZAfgGQA2gKA1AUQARAGAvAVQAvAWAOAIQAJAFANARQARAVAHAGQARAPAhARIA0Acg");
	this.shape_302.setTransform(3824.075,4094.7305);

	this.shape_303 = new cjs.Shape();
	this.shape_303.graphics.f("#615646").s().p("AhPApQAIgDADgCQAYgPA0gcQAwgbAagPQgWASgbAZIhVAoQgDAGgIAEIgLAGQgKgGAFgDg");
	this.shape_303.setTransform(3943.3319,4058.975);

	this.shape_304 = new cjs.Shape();
	this.shape_304.graphics.f("#7C7F65").s().p("AhAAtIAWgiIALgGQAJgEACgFIBVgpIgyAtQgeAZgbAPQgKAGgLAAIgBgBg");
	this.shape_304.setTransform(3940.075,4062.8519);

	this.shape_305 = new cjs.Shape();
	this.shape_305.graphics.f("#615646").s().p("AgDAGQgFAAAAgDQADgDAFgDQAFgEADADQACABgHAJIgDAAIgDAAg");
	this.shape_305.setTransform(3931.5632,4072.4854);

	this.shape_306 = new cjs.Shape();
	this.shape_306.graphics.f("#615646").s().p("AhCAwIgOgSQgDgEAAgJIgBgJQAKgLAagIIAmgOQABAGgLAJQgLAIAEAFIALAGQAKAGAEgBQACAAACgHIAEgJIARAAQADgKgGgBQgIABgBgBIgDgNQgDgFgPAGQALgGAIgJIAOgTQALABAMgGQAWgBgBANQgBAMgPANQAVgEAEABQAIADABATQgnAPg+ApIgRAIQgMAFgFAEQgGgFgKgMgAguAZQgIAEAEACQAFACAFgDIAHgHIgDgBQgEAAgGADgAgZAUQAGgDgGgDgAgKgZIAAAAg");
	this.shape_306.setTransform(3931.275,4073.3716);

	this.shape_307 = new cjs.Shape();
	this.shape_307.graphics.f("#B0AFAA").s().p("ABQCSQhzgNgpgDIhUgGQgqgEgqgHQALgHAVgGQAXgIAJgEQAKgFAdgSQAXgPARgGIAIAAQAGgBACgEIAFAAQAFABACACQABABAEAJQADAGAGgCIAKgLIAKgMQAGAOALgDQgBgGAFgFQAGgEABgCQA9gLAugkQARgPAhgpQAfgpAQgOQAFgEAMgFIARgIQgCAUAUAJQgPAKgCAtQgBAwgDAFQgDAFhLAdQhIAdgRAEQgCAGADAEIAJAGQANAIA8AVQA+AWAOABIALALQgdAOg8AAQgaAAgggDg");
	this.shape_307.setTransform(3906.85,4093.079);

	this.shape_308 = new cjs.Shape();
	this.shape_308.graphics.f("#35322B").s().p("AgPA8IAHgJQAIAAAGgFQAMgQAChhIAGAAIgCBQQgHArgqAMQAFgDAFgFg");
	this.shape_308.setTransform(3951.45,4045.25);

	this.shape_309 = new cjs.Shape();
	this.shape_309.graphics.f("#D3D3D3").s().p("Ag4AzIAJgzIAIgyIAAgMIBgAGQgBAYgGAgIgLA4IhfAHg");
	this.shape_309.setTransform(3925.6,4043);

	this.shape_310 = new cjs.Shape();
	this.shape_310.graphics.f("#989387").s().p("Ah/ByIACgQIAKhZQAEgMABgKIALg5QAGghABgYIBtAFQBFADAqAEQgCBigMAPQgFAFgJAAQgggHgzgDIgwgCQgegBgTgDIgYCCIgRALQgHgEABgKg");
	this.shape_310.setTransform(3940.6233,4050.075);

	this.shape_311 = new cjs.Shape();
	this.shape_311.graphics.f("#615646").s().p("AgCAAIgDgFIADgFQAKAHgDAOQgFgFgCgGg");
	this.shape_311.setTransform(3863.0731,4054.325);

	this.shape_312 = new cjs.Shape();
	this.shape_312.graphics.f("#615646").s().p("Ah5AEIAhAAQAVABALgBQAIAAAJgFIBUAAIAlgGQAdgFALAEIgDAEIgEAEIiJAKQgJgBgqABIgHABQgbAAgOgHg");
	this.shape_312.setTransform(3876.925,4055.6588);

	this.shape_313 = new cjs.Shape();
	this.shape_313.graphics.f("#766F62").s().p("AhWA7QgEAAgFgOQgEgNgGAAQgFgMgJgRQgLgSgEgIQgCgFgBgMQgBgOgBgEIAJAAIAIAAIACAGQADAGAGAGQACABAJAAQAQAHAeABIAwACIB/gLQAXABgEAKQgEAIgJADIieAMQgHANACARIAFAfQgIgDgWAEIgYADIgBAAg");
	this.shape_313.setTransform(3874.8302,4059.6403);

	this.shape_314 = new cjs.Shape();
	this.shape_314.graphics.f("#D3D3D3").s().p("AgbAwQgQgqAWg2QAMAIAVAdQAYAegBAJQgBAEgbAJQgUAIgKAAIgEgBg");
	this.shape_314.setTransform(3853.9176,4047.261);

	this.shape_315 = new cjs.Shape();
	this.shape_315.graphics.f("#7D7E77").s().p("AgOAVQgEgLAMgSQAKgTAKAJQAFAFgKATQgIAQgJAAIgGgBg");
	this.shape_315.setTransform(3910.0067,4054.5287);

	this.shape_316 = new cjs.Shape();
	this.shape_316.graphics.f("#989387").s().p("AgnBQQgBgFABgBQAHgIADgHIAXhHQAQg2AGgJQADgEAJAAQAJgBADAEQABAJgQBDQgQBBgEAGQgFAJgOAAIgZAAg");
	this.shape_316.setTransform(3906.2529,4065.1222);

	this.shape_317 = new cjs.Shape();
	this.shape_317.graphics.f("#606156").s().p("AgLABQAAgQAGgCQAFgBAFAIQARAXgbAFIgGgRg");
	this.shape_317.setTransform(3856.2658,4066.7638);

	this.shape_318 = new cjs.Shape();
	this.shape_318.graphics.f("#35322B").s().p("AgJAoQABgFgDgHIgDgLIACgHQABgGgDgEQAKAAAFgJIAGgTIAAgFQAFgBABgFQAFAFgKAgQgLAkAAAGg");
	this.shape_318.setTransform(3882.7556,4070.25);

	this.shape_319 = new cjs.Shape();
	this.shape_319.graphics.f("#615646").s().p("AgjAOQAGgCAEgGQAKgQAJgDQgIAUAOADIAkgCIAAAGg");
	this.shape_319.setTransform(3887.9,4072.825);

	this.shape_320 = new cjs.Shape();
	this.shape_320.graphics.f("#615646").s().p("Ag1ABIAGgEQANgDAmABIA4ACQgYAHgkABIg7ACIAGgGg");
	this.shape_320.setTransform(3875.275,4074.6875);

	this.shape_321 = new cjs.Shape();
	this.shape_321.graphics.f("#606156").s().p("AAzAPIg3gCQgmgBgOADIAAgWQANgIAnACQAjABAUAFIAEAKQADAHgBAFg");
	this.shape_321.setTransform(3876.1375,4072.7382);

	this.shape_322 = new cjs.Shape();
	this.shape_322.graphics.f("#606156").s().p("AgkAAQgHg4AfgtQAAACgGAPQgWA3AQAoQAIAUARgFQALgDAagMQgCAEgBAOQgBANgCADQgCAFgSAWQgQAUgDAKQgZhJgEgdg");
	this.shape_322.setTransform(3853.5597,4050.925);

	this.shape_323 = new cjs.Shape();
	this.shape_323.graphics.f("#35322B").s().p("AgtBhIgOgkQAcgFgQgYQgGgJgFACQgHACABARQgQglgHgUQADgKARgUQAQgUADgGIgBAHQgCAIABACIAOgUQgBgDgFACIgFAEQABgEACgNQABgOABgDQAEgKAKgJQALgKAJAAIABAAQgFAOgFgBIgIgBQgEAEAJALIANASQABAEABAOQABAMACAFIgFAAIgRgXQgBAIgHAMQgGAOgBAGQgCAIAFADIAAAZQAAAPgGALIAJgBQAHgBABAEQACAFgLAGQgJADAHAGQACABAJgCQAJgEACgCQABgCAAgJQgBgGAGACQABAMgMAWQgJAPAJASIAOgQIAOAtQAFABAGgSQAJACAEgDQADgCAFgJIAHAAIgEAHQgDAGACAEQAMgHAEAFQAFAIAEABQAOABABgJQAAgNAFgDIAAAXIgFAFIgGAGQg1ADg1ACQgHgNgJgXgAgNBpQgDANALAFQAMAFgJgcQgDgDgCAAQgEAAgCAIgAg1ADIAGAAIAAgVIgGAAgAhJgGQAGgEgGgDgAhDgSQAGgDgGgDgAg9geQAFgCgFgDgAg4gpQAGgCgGgEg");
	this.shape_323.setTransform(3861.625,4062.5);

	this.shape_324 = new cjs.Shape();
	this.shape_324.graphics.f("#606156").s().p("AAUBSIgGAAQAAgFAMglQAKghgFgFIgGgDIgIgBQgXgDgpAAQgoAAgaADQghACgEAIIAAAGQgIgHgDgOQgDgRgDgHQAGAAAFANQAFAOAEAAQACABAXgEQAVgEAIADIgFgfQgCgRAIgOICdgMIAHAOQAFAIAAAHQgUgGgkAEQgoAEgRgCIAAAkQAAADAkACQAkADAEgBQAFgBAJgNQAKgPAEgDIAJAXQgSAagFAeIgGAKQgCAFACAHIAGAAQgBgPABgHIAGgGIAFgGIAcgoIASgQIAIAFQAHADACAEQgBABABAJIAAALQAGABAAgGIgBgLQADgCANAHQAPAHAEAAQgDAHgDAgQgBAEgEAIQgEAIADAIQghAKgSABIgkACQgPgDAIgVQgJADgKARQgFAJgLAAIgHgBgAB6AZIAGAAQACgRgFAAQgFAAACARgAhDg1QgPADAJAVQAIAVAMgLQADgDgDgQQgDgQgJAAIgCABg");
	this.shape_324.setTransform(3880.975,4066.0485);

	this.shape_325 = new cjs.Shape();
	this.shape_325.graphics.f("#D3D3D3").s().p("AgmAHQAqgPBmgiQAJgDAdgOQAZgJAKAJQgBAngPALQgKAHglAKQgKgBgYAEQhDALjBArQA8gcBQgeg");
	this.shape_325.setTransform(3826.95,4050.1311);

	this.shape_326 = new cjs.Shape();
	this.shape_326.graphics.f("#ABB4B1").s().p("ALzBPQopgnkUgVQnpgklTgnIghgFQgTgCgPABQgEgHgBgNIgBgTQBNAJBzAHIDAAMIBdAGIMsA4IA1AHQAjAEARAAQAKAAAagDQAXgEAMACQAqAGAqAEIBUAGQApADB0AOQBpAIArgTQABgBAJABIADBVQiQgQhNgHg");
	this.shape_326.setTransform(3833.35,4104.925);

	this.shape_327 = new cjs.Shape();
	this.shape_327.graphics.f("#7D7E77").s().p("AmNAcIMVivQgbCkAhCDQm/gtlchLg");
	this.shape_327.setTransform(3695.35,4083.325);

	this.shape_328 = new cjs.Shape();
	this.shape_328.graphics.f("#7C7F65").s().p("AGOCaIg1gHIg0gcQghgRgRgPQgHgGgQgVQgOgSgJgFQgOgIgvgWQgvgUgRgGQg1gUg1AKQgfAGg7AYQg5AYggAFQgzAIgygVQACAGgDALQgCALgFAAIheAAQgBgGAIAAIANABQAYgBAvABIAAgdQAHAAAAgVQAAgWgHgHIAAAyQgmAEgPAEQgQAEghAQQgDgGgPAAIgQABQgBgBAAggQAAghgFgHICOAAQgEgEgCgBIgHgBQgTgCgkAAIg3ACIgKAAQgEABgFAFQgIAIAFAjQAGAlAOAEQgHAFgGAQQgGAPACAKIhegGIjAgMQhygHhOgJQgKgwgCg1QgCgoADg/QBfgECMAAIDqgBQAigBA8gEQA1gCAsAGIgBAAQAYADApAKQAtALAUADQCnAcDAADQCFADDjgKIB+ABQBSAAAqgHQANgCAjgZQAhgXATAAQAFAHAJACIAJACIABAJQAAAJADADQAEAIAKALQAKAMAGAFQgQANggApQggApgRAOQguAmg+ALQAHgLAQghQASglgCgCQgBgCgFABIgEAAQgDgEgbBAQgiBDghgEIgXgWQgQAFgYAPQgcATgKAFQgJAEgYAHQgUAHgLAGQgMgCgXAEQgaAEgKAAQgRAAgjgFgAGSghQABABABAMQAEAMAQgDIADgcQAFAYAbAAIAzgBIAAgXIhkgDQhUgBgEAEQgBAWABABQACACA/gCIAFgOQABgHAEAAQACAAADAEgAFIg1QAEABAKgEIBkAAIAAgRIh4AAQAAAUAGAAgAKChDQARgFAWgCQgWAAgQgFg");
	this.shape_328.setTransform(3830.275,4089.025);

	this.shape_329 = new cjs.Shape();
	this.shape_329.graphics.f("#615646").s().p("ABHCDQgJgCgCACIgLgMIAWAAQgHgYABgpIABhBIieBEQAAAEALAFIAQAGQASAHArAMQAlAMAQAQQgOgBg9gVQg7gWgPgIIgIgGQgDgEABgGQASgEBIgdQBKgdADgFQADgEABgwQACguAOgKQAHgGAMABIAPgBIAAAGQgUAGgOAAQABAIgCALIgEASQgHBJAMCLg");
	this.shape_329.setTransform(3923.575,4093.55);

	this.shape_330 = new cjs.Shape();
	this.shape_330.graphics.f("#7D8066").s().p("AjpDMQAIgqAmihQAdh9AKhQQARAGAMAAIAAALQgLgCgBAHIABAPQgGAnAAAsIAAAFQgKgCgCAGQgBAEgBAJQgMApgOA/IgXBqQAVgDAYgPIApgcQCFg/Bdg9IAGAAQAIgDADgIQATgJAEgDQArgMAHgqIABhSIAcAAQADAbgFAlIgKA/QgCAEgFAEIgJAHIgLAGIgMAGQgZAQgzAbQg1AdgYAPQgDACgIACQgGAEALAGIgWAiIgOASQgIAKgMAGIglANQgaAJgLAMIgIgCQgKgDgFgGQACgLgCgBQgDgDgvAeQgoAZgJAAIgDgBgAh6CZQAGgDgGgCgAhxCRQAEABAKgFQAJgGgDgEgAhTB6IADAIIApgVIgDgHgAgbBcIgHAHQAEACAJgEQAIgEgEgCIgDgBQgEAAgDACg");
	this.shape_330.setTransform(3933.6029,4056.6362);

	this.shape_331 = new cjs.Shape();
	this.shape_331.graphics.f("#7D8066").s().p("AgCADIAAgFIAFAAQgBABABAEg");
	this.shape_331.setTransform(3954.3,4052.925);

	this.shape_332 = new cjs.Shape();
	this.shape_332.graphics.f("#7D8066").s().p("Ah8C+IAGiIQgjADhvgHQh6gIgFgLQApAABfAKQBZAJAwgCIARjcIALAAIgRDRIC7AAQgDgOAHgoQAFgigJgTQAKgSADgnQACgsACgSIALAAIgRDiQDjgDBKgDIAAAMQkNgBiFABIhhAAIgGCTIgLAAg");
	this.shape_332.setTransform(3993.8375,4050.075);

	this.shape_333 = new cjs.Shape();
	this.shape_333.graphics.f("#35322B").s().p("AheARQAFgjAAgKQAAgwBTAWQAKADBjAoQgBgBABAIQACAHgCgBQiFg0gOABIg7BvQAEgLAFgig");
	this.shape_333.setTransform(3898.1571,4052.1535);

	this.shape_334 = new cjs.Shape();
	this.shape_334.graphics.f("#35322B").s().p("AAxAwIgagIQgCgEgVgPIgZgQQgGgFABgIQABgGgIgDQgEgCgCgEQgDgEgMgLQgMgKgBgEIApAXQAWAWAZAVQAnAhAQADQAAABAAAAQAAABgBAAQAAAAgBABQgBAAgBAAQgFAAgOgFg");
	this.shape_334.setTransform(3891.4293,4060.4286);

	this.shape_335 = new cjs.Shape();
	this.shape_335.graphics.f("#35322B").s().p("Ag1AGQASgCAhgJQAHABAIAFQAHABALgNIAAALIAXgFQgBABABAEIAAAGIhrAFg");
	this.shape_335.setTransform(3896.9,4073.1);

	this.shape_336 = new cjs.Shape();
	this.shape_336.graphics.f("#35322B").s().p("AgCgDQAGgKAFgJIgFAWQgDALgIAMQgBgSAGgIg");
	this.shape_336.setTransform(3900.8479,4069.675);

	this.shape_337 = new cjs.Shape();
	this.shape_337.graphics.f("#35322B").s().p("AgFABQACgNACgEQAJgEABgCQgDAGgCAQQgDAPgJAIIADgWg");
	this.shape_337.setTransform(3898,4067.425);

	this.shape_338 = new cjs.Shape();
	this.shape_338.graphics.f("#7D7E77").s().p("AgYBJQACgGABgLIADgRQAMg1Aag7IADADQACAEAAAFQgBAOgLAyQgLA2gDAHQgDAEgHADQgFADgFAAIgDgBg");
	this.shape_338.setTransform(3912.1792,4044.7125);

	this.shape_339 = new cjs.Shape();
	this.shape_339.graphics.f("#606156").s().p("ACbBVIAJgHQAGgEABgEIAKg/QAGgkgDgbIgiAAQgqgDhFgDIhugFIhhgGQgOgBgOgFIAAgFQA3ACB+AJQBvAFBBgLIAAAGIgGAGIATAAQANABAFAEQAJAGgIA4QgHA2gJAQQgCAGgHAEIgHAFg");
	this.shape_339.setTransform(3938.4579,4044.125);

	this.shape_340 = new cjs.Shape();
	this.shape_340.graphics.f("#606156").s().p("AgEADIAJgFIAAAFg");
	this.shape_340.setTransform(3953.45,4052.925);

	this.shape_341 = new cjs.Shape();
	this.shape_341.graphics.f("#606156").s().p("AhDAlIghAAIgGgGQADgQgLgHIgDAGIgHAAIgKAAIgNgRQgIgMAEgEIAHABQAFABAFgNQACgFAEgBIAxA8IDpgPIAAAAQgEAOgJADQgLgEgWAFIgdAFIhxAFIgOAAIgTAAg");
	this.shape_341.setTransform(3874.2971,4052.375);

	this.shape_342 = new cjs.Shape();
	this.shape_342.graphics.f("#7D7E77").s().p("AgyA5QAHADAcgJQAagJABgFQABgIgXgeQgWgdgMgIIADgIQACgFAAgEIAMgRQA/AsAPAzQgEACgBAEQgJABgLAJQgLAJgEAJIgjAPIgHABQgNAAgGgQg");
	this.shape_342.setTransform(3856.225,4046.301);

	this.shape_343 = new cjs.Shape();
	this.shape_343.graphics.f("#606156").s().p("AAfA2QgQgEgMgFQgjgRgSgEQgegFgSAgQgLgTARgqQARgrAUgDQAMgCAdAOIAoATQAoAQAKAHQAVAPAHAjQgHAFgGADQgKAEgKgJQgDgDgEADQgFAGgDAAIgDAAQgHAAgPgDg");
	this.shape_343.setTransform(3899.1339,4044.1348);

	this.shape_344 = new cjs.Shape();
	this.shape_344.graphics.f("#606156").s().p("AgPAHIAegOQgHANgLACIgCAAIgKgBg");
	this.shape_344.setTransform(3899.05,4062.58);

	this.shape_345 = new cjs.Shape();
	this.shape_345.graphics.f("#606156").s().p("AgyA7QgtgZABgDQgNgcASg1QARg1ASgBQAEgBAeANIAhAOIAHgCQAJgCAFACQAEACAlACQAcACgDAKIg3CpQgsgQgzgeg");
	this.shape_345.setTransform(3898.3998,4057.174);

	this.shape_346 = new cjs.Shape();
	this.shape_346.graphics.f("#615646").s().p("AglB7QgIgGgIgBQgDgIAEgHQAEgJABgEQAJgHADgQQADgRACgGQAIgUASghIAZg4IAJgfIAHgYIARAAQAEAEgaBKIggBWQgBAEAAAJQAAAIgBACQgEAJgIAKQgFAIAAASQgJANgHAAIgCAAg");
	this.shape_346.setTransform(3901.957,4060.9);

	this.shape_347 = new cjs.Shape();
	this.shape_347.graphics.f("#615646").s().p("AgFAiIAAgMQgBgJABgBIAGAAQAGAAgCgGQgOgDgOgMIgWgYQAIgCAnAUQAnASADAEQABABAAAHQABAGgBACQgBACgKAEQgEAAgPgHQgNgHgCACIAAALQABAGgFAAIgBAAg");
	this.shape_347.setTransform(3894.3583,4062.8466);

	this.shape_348 = new cjs.Shape();
	this.shape_348.graphics.f("#615646").s().p("AhuDbQjBgEimgcQgUgDgtgKQgqgKgXgDIAAgGQDmAuEoALIANADQAIADAEAAQgKgqgYhCIAGADQAFAFACAEIASA1QAPArADAAIIGgSIBcmdIgPgBQgIABgCAHIhTFrQgBACgRAEQgQADgEAAQgFAAgFgCIgDgDIAAgGIAYABQAOgBAHgJQAEgGAPhCQAQhCgBgIQgCgEgJAAQgJAAgDAEQgHAIgQA2IgXBIQgDAIgHAHIgXAGIAAgLQAJgMADgLIAFgXQARghAVg+QAYhGAMgbIALAGIgCARQgBALgCAGQAGABAGgDQAHgDADgFQAEgHALg1QALgzABgPQABgFgDgEIgCgDIAAgLQAFgEABgCIAnAAIAAAGQgKBQgdB9QgmChgIAqQAFAFAvgeQAvgdADADQACABgCAKQgSAAgiAYQgjAZgMACQgrAHhRgBIh+AAQi0AIh4AAIg8gBgAHogmQgMATAEAKQAOAGAKgUQAKgUgFgFQgDgDgEAAQgGAAgIANg");
	this.shape_348.setTransform(3860.5125,4057.551);

	this.shape_349 = new cjs.Shape();
	this.shape_349.graphics.f("#615646").s().p("AAeCFQgehagHgrQgMhOAZg5IgWAGQgQADgHACIAAgGQALgDAWgJQATgHAPACQgkAhAIBlQACAaAOA2QAMAwAMAhQgIgIgCgHg");
	this.shape_349.setTransform(3848.275,4053.7528);

	this.shape_350 = new cjs.Shape();
	this.shape_350.graphics.f("#766F62").s().p("AO0CQQj9gZjBg3QgQgMgCggQgBgXgigEQkWggnWggQo5gni3gRQhBgGhugNQiBgQgtgEIAAgGQFSAnHpAlQEVAVIoAnQBKAGCUARIgDhVIAGAAIACAEQADAFAAAEIAGBCQADAmADAaQADAJARADIAZADQCkAzEEAcQCgAQESANIAAAFQk+gPiHgOg");
	this.shape_350.setTransform(3883.225,4116.525);

	this.shape_351 = new cjs.Shape();
	this.shape_351.graphics.f("#7D8066").s().p("AENDBIgNgDQkmgLjngtIgHgFQgEgDAAgCQgBgDAOgeQAOggABgOQABgKgGgfIgEgdQADgEBCgZIBQgcIAVgIQANgEAIAEIilBEQgGAGAAAUIAAAhQAAAUgEAYQgCALAKgGIAPgLQAsgRA9geIBogyIBQgjQA0gUAdgQQASgJAJgTQALgWgNgNQgJgJgaAKQgdANgKAEQgDgIgIADIgOAFQgPAEgwATQgnAQgXAFQgHABgBgBIAAgKQAugLBEgbIBxgqIAAAAQAHgCAPgDIAXgGQgaA5ANBOQAHAsAeBZQADAHAHAIQAZBCAJAqQgEAAgIgDgACLhBQiMA3jqB2QgBAHAPAFIAUAFQBCAQBaAIICcAHIBHAEQAqADAdgBIhQjog");
	this.shape_351.setTransform(3827.5,4059.75);

	this.shape_352 = new cjs.Shape();
	this.shape_352.graphics.f("#606156").s().p("AlVEJQiqgTh8gUQhlgPg7gKQhrgSgugTIgMgFQgEgDABgIQHghxHGhRIAOgEQAKgBADAGIg6APQgkAIgZAAIgGAyIJygMQAagZAGgpQAGgogPgiQhhAKiGAXIjlApQgFAAgEgDIgFgDQAFgFAIgDIAOgDQA8gMCkgVQCSgUBLgSQBNgTCPg4QCjg/A9gTIAAAHQgZAIhYAiQhGAagtALIAAAKQABACAHgBQAXgGAogPQAvgTAQgGIANgFQAJgBADAGQhmAkgpAPQhRAeg8AcIgNABIgIAAIgVAVQgEAHAAAPIABAYIgMAAIAAggQAAgWAGgGIClhEQgIgEgNAEIgWAIIhPAcQhCAZgDAEIAEAeQAGAfgBAKQgBAOgOAgQgOAdAAADQAAACAFADIAHAEIAAAGQgrgGg1ACQg8AEgiAAIjrABQiLABhfADQgCBBABAnQACA2ALAvIABAUQABAMAEAHQAPgBATADIAiAFIAAAGIkmgfgAubCfQFcBLHAAtQghiDAbikg");
	this.shape_352.setTransform(3747.9063,4070.25);

	this.shape_353 = new cjs.Shape();
	this.shape_353.graphics.f("#7C7F65").s().p("AlDAaQAYAAAkgJIA7gOQARgDAigIIAEAEQAFADAEgBIDlgpQCGgWBhgLQAPAigGAoQgHAogZAbIpyAMg");
	this.shape_353.setTransform(3768.1857,4065.4);

	this.shape_354 = new cjs.Shape();
	this.shape_354.graphics.f("#766F62").s().p("AgBgCQAGACgGADg");
	this.shape_354.setTransform(3997.6625,4101.775);

	this.shape_355 = new cjs.Shape();
	this.shape_355.graphics.f("#7D7E77").s().p("AAAgCQAEACgEADg");
	this.shape_355.setTransform(3989.1375,4093.825);

	this.shape_356 = new cjs.Shape();
	this.shape_356.graphics.f("#766F62").s().p("AgBgCQAGACgGADg");
	this.shape_356.setTransform(3980.6125,4093.825);

	this.shape_357 = new cjs.Shape();
	this.shape_357.graphics.f("#7D7E77").s().p("AgBgCQAGACgGADg");
	this.shape_357.setTransform(3988.5625,4092.675);

	this.shape_358 = new cjs.Shape();
	this.shape_358.graphics.f("#7D7E77").s().p("AgBAEQgDgEACgFQACgDACAEQAEAEgDAFIgCACQAAAAgBAAQAAAAAAgBQAAAAAAAAQgBgBAAgBg");
	this.shape_358.setTransform(3990.1374,4106.6);

	this.shape_359 = new cjs.Shape();
	this.shape_359.graphics.f("#766F62").s().p("AARAQIgJgGQgQgKgOgPIAtAZQAAAGgEAAIgCAAg");
	this.shape_359.setTransform(3983.025,4096.545);

	this.shape_360 = new cjs.Shape();
	this.shape_360.graphics.f("#766F62").s().p("AgFADQgDgCAFgCQADgEAFADQAEACgEACQgDACgCAAIgFgBg");
	this.shape_360.setTransform(3996.65,4093.275);

	this.shape_361 = new cjs.Shape();
	this.shape_361.graphics.f("#7D7E77").s().p("AgHANQghgHALgVQALAKAUADIAfADIgBAAIABAGQAAAFgBAAQgFAEgLAAQgKAAgNgDg");
	this.shape_361.setTransform(3983.1847,4101.3885);

	this.shape_362 = new cjs.Shape();
	this.shape_362.graphics.f("#7D7E77").s().p("AgggvIBBBfQhEgyADgtg");
	this.shape_362.setTransform(3984.0187,4090.975);

	this.shape_363 = new cjs.Shape();
	this.shape_363.graphics.f("#7D7E77").s().p("AghAcQgCgXgEgKQASACAWgJQAigPAFgBQgNAXgSAQQgSASgQAAIgIgBg");
	this.shape_363.setTransform(3985.275,4107.2371);

	this.shape_364 = new cjs.Shape();
	this.shape_364.graphics.f("#7D7E77").s().p("AgXAbQgJgTACgCIAAAAQANAAAHgGQAJgFAMgQQANgRAIgGQgBAZgMAXQgMAZgRAQQgDAAgKgSg");
	this.shape_364.setTransform(3986.6826,4112.275);

	this.shape_365 = new cjs.Shape();
	this.shape_365.graphics.f("#7D7E77").s().p("AgHALQgUgmAEgRQABgEAJgIQAKgJADAEQgBAZAKAlQAOAwACAOQgRgTgPghg");
	this.shape_365.setTransform(3985.3837,4085.5135);

	this.shape_366 = new cjs.Shape();
	this.shape_366.graphics.f("#7D7E77").s().p("AgOhGIAcgDQgHAdACAsIADBKQgahIAAhIg");
	this.shape_366.setTransform(3989.55,4084.45);

	this.shape_367 = new cjs.Shape();
	this.shape_367.graphics.f("#7D7E77").s().p("AAABKQgXgaABgFQABgDAMgRQAKgQABgHIAUhJQgBAQABAnQABAjgCATQgFAmgNAAIgDAAg");
	this.shape_367.setTransform(3989.9146,4115.736);

	this.shape_368 = new cjs.Shape();
	this.shape_368.graphics.f("#989387").s().p("AgTArIgMgOQgJgMgIgDQAIgWAZgYQAcgeASAMQASAKgBAtQAAAvgaACIgpgLg");
	this.shape_368.setTransform(3991.2507,4100.0637);

	this.shape_369 = new cjs.Shape();
	this.shape_369.graphics.f("#766F62").s().p("AgWAOIgcAAIAAgLIAnAAQAggCABgCQgFgGAGgGQABgBANAAQANAAABABQABABgBALIAAAPIgrABIgegBg");
	this.shape_369.setTransform(3996.125,4051.2167);

	this.shape_370 = new cjs.Shape();
	this.shape_370.graphics.f("#A1946E").s().p("AgqA2IAAgMQAZACAwgCIAAgPQABgMgBgBQgBgBgNABQgNAAgBAAQgEAGADAGQgBADgfACQADgUAbgYQAfgfAGgJQAJATgFAiQgHAoADAOg");
	this.shape_370.setTransform(3998.0758,4048.4);

	this.shape_371 = new cjs.Shape();
	this.shape_371.graphics.f("#7C7F65").s().p("AgFADQgDgCAEgCQAEgDAFACQAEACgEACQgDACgCAAIgFgBg");
	this.shape_371.setTransform(4017.7,4090.9874);

	this.shape_372 = new cjs.Shape();
	this.shape_372.graphics.f("#606156").s().p("AgvgqQARAEAOANQAUAUAsAwQhAgygfgjg");
	this.shape_372.setTransform(4022.525,4103.475);

	this.shape_373 = new cjs.Shape();
	this.shape_373.graphics.f("#766F62").s().p("AgbgCQAAgDAaAAQAaAAAEAFIAAAGg");
	this.shape_373.setTransform(4000.05,4099.75);

	this.shape_374 = new cjs.Shape();
	this.shape_374.graphics.f("#766F62").s().p("AgcgMIA4ADIAAAWg");
	this.shape_374.setTransform(4001.2125,4103.625);

	this.shape_375 = new cjs.Shape();
	this.shape_375.graphics.f("#766F62").s().p("AgbgdQAlAKASAmQAAAFgFAGg");
	this.shape_375.setTransform(4001.225,4108.725);

	this.shape_376 = new cjs.Shape();
	this.shape_376.graphics.f("#7D7E77").s().p("AAXgaIACAHIADAKQgJAaguAKg");
	this.shape_376.setTransform(4000.075,4093.4);

	this.shape_377 = new cjs.Shape();
	this.shape_377.graphics.f("#615646").s().p("AgKgSQAogUA0gGQABAGgEAFIgIAGQgDgHgJACIgOAEQgpAKgcATQgRALgpAiQAYgpAwgXg");
	this.shape_377.setTransform(3977.6091,4081.05);

	this.shape_378 = new cjs.Shape();
	this.shape_378.graphics.f("#766F62").s().p("AgLgDQAJgTAOgIIAEAHQAEAGADAJIgtAnQACgRAJgRg");
	this.shape_378.setTransform(3999.5,4089.275);

	this.shape_379 = new cjs.Shape();
	this.shape_379.graphics.f("#7D7E77").s().p("AAGg4IAEABQAFgBACAEQADAEABAJIACALIgtBVg");
	this.shape_379.setTransform(3997.225,4086.15);

	this.shape_380 = new cjs.Shape();
	this.shape_380.graphics.f("#7D7E77").s().p("AgQAAQACgpAJggQAJAEAFAEIAIAJIghCCQgBg0ABgWg");
	this.shape_380.setTransform(3994.375,4084.45);

	this.shape_381 = new cjs.Shape();
	this.shape_381.graphics.f("#989387").s().p("AgFBPQgEgRACg9QABg2gLgaIARAiQAXA+gHA1IAAAGQgDgBgKADIgGACQgBAAAAAAQAAAAgBAAQAAAAAAgBQAAAAAAAAg");
	this.shape_381.setTransform(3996.729,4117.1692);

	this.shape_382 = new cjs.Shape();
	this.shape_382.graphics.f("#7D7E77").s().p("AgHAAQgMgrgOgZQALAEAUAcQAEAHAKATQAKAPAMACQgEAWgEAMQgDAHgMAWIgShGg");
	this.shape_382.setTransform(4000.075,4114.4);

	this.shape_383 = new cjs.Shape();
	this.shape_383.graphics.f("#7C7F65").s().p("ACRDfQg9gogggRIijhUQiFhFgIgTQgDgGAFgCIAKgDQBKghA1giQAngZBNg6QAoghASgMQAcgTApgLIAOgEQAJgCADAHQgIAKgJASQgWAjgGAQQgJAWgDAmQgCAfAIBBQAJBOAOAEQAHAuASAcQAQAZAnAgIAAAEQAAAFADACIAbALQARAHgCAKIgTACQgrAAgugZg");
	this.shape_383.setTransform(3969.054,4102.4263);

	this.shape_384 = new cjs.Shape();
	this.shape_384.graphics.f("#B6A786").s().p("AgFBnQhfgJgpAAQgBgFABgBIAHgFQAHgEACgGQAIgQAIg2QAIg4gKgGQgEgEgNgBIgTAAIAGgGIBigRQA8gLAmgFQAQgCAegCIAvgDIgRDdIgSAAQgtAAhJgIg");
	this.shape_384.setTransform(3968.8,4043.8424);

	this.shape_385 = new cjs.Shape();
	this.shape_385.graphics.f("#B6A786").s().p("AkFBvQA+gpApgQQgCgUgHgCQgEgCgVAEQAOgMABgMQACgNgXABQAagOAfgaIAzgtQAdgbAWgTQAHgCAFgDIARAAQAFALB5AHQBwAHAigDIgGCIQj0AjjdBOQgCABgOAAQgLAAgHAFQgUgIACgUg");
	this.shape_385.setTransform(3955.7157,4067.125);

	this.shape_386 = new cjs.Shape();
	this.shape_386.graphics.f("#7C7F65").s().p("ABHAXIAAgiIiZATQBNgbBMgDIAEADQAFADACAAIABATQgBAMgFAIg");
	this.shape_386.setTransform(4027.075,4089.575);

	this.shape_387 = new cjs.Shape();
	this.shape_387.graphics.f("#B6A786").s().p("AgyBKIAFiTIBgAAQgJAYgoAxQgjArgGAfIgLAAg");
	this.shape_387.setTransform(3987.575,4061.725);

	this.shape_388 = new cjs.Shape();
	this.shape_388.graphics.f("#989387").s().p("AAKDMQgQgCgDgKQgEgagDgnIgFhBQgBgEgCgFIgDgFQgLiRAGhCIAEgSQACgMAAgHQANgBATgFIAGAAQgJAZADAkIAGA9IAGCSQAFBTAMA+IgZgDg");
	this.shape_388.setTransform(3934.0576,4101.7625);

	this.shape_389 = new cjs.Shape();
	this.shape_389.graphics.f("#B6A786").s().p("AhmByIARjRQAMgBAigIQAfgHANgBQARgCAgABIAxABQgCASgCArQgDAogLARQgGAKgfAeQgcAZgDAUIgnAAIAAAMIAbAAIAAALg");
	this.shape_389.setTransform(3993.25,4042.355);

	this.shape_390 = new cjs.Shape();
	this.shape_390.graphics.f("#A1946E").s().p("AjVAAQAogwAJgYQCGgBENABIAIATQAHAOABAJQACANgBAWIAAAjQkLABj0AhQAGgeAkgsg");
	this.shape_390.setTransform(4009.1813,4061.7);

	this.shape_391 = new cjs.Shape();
	this.shape_391.graphics.f("#B6A786").s().p("AiQhtICYgGQBZgCBBADQgKAUgBAgIAAA1QgCAUgJAoQgGAjAGAaQgyACj7ADg");
	this.shape_391.setTransform(4019.1,4042.0432);

	this.shape_392 = new cjs.Shape();
	this.shape_392.graphics.f("#B6A786").s().p("AHHFPIgoAAQgZABgOgBQkTgNiegQQkFgcikgzQgMg/gFhTIgFiSIgGg8QgDgkAIgaQCqgvBKgSQCJghBwgPQBkgMCcgJIEBgNIgRDSQhOADhMAcICagUIAAAiIhxANQhdALgFAFQgDAEAJAJIANALIAJAJQAFAFAHABIAGAGQAfAiBBAyIAGAGQAaAaA2AwQABBdAKBTIghAAIgYAAgAAAjoQgzAGgpAVQgwAYgYAoQhOA6gmAZQg2AihKAgIgJADQgFACADAGQAIAUCEBFIClBUQAgARA9AoQA3AeA0gHQAKgBANgGQAOgHACgIIAAgGQARACAFgKIAHgUQAMgWADgIQAEgLAEgWQABgFgBgMIAAgRQAFgGAAgFQACgcgCgdQABgQgBgHQgBgJgEgGIgGgIIAAgFIADgjQAAgQgDgWIgDgLIgDgGIgFgXQgDgJgEgGIgFgIIgLgcIgCgLQgBgJgDgFQgCgDgFAAIgEAAQAAgJgGgFIgGgCIgFgBIgJgJQgEgFgKgDQgUgIgUAAIgFAAQgMAAgXACgAE6haQgEAEADABQAFADAFgDQAFgEgEgBIgFgBQgCAAgDABg");
	this.shape_392.setTransform(3985.8359,4099.825);

	this.shape_393 = new cjs.Shape();
	this.shape_393.graphics.f("#606156").s().p("AgnAAIAAgFQAaABA1gBIAAALIhPgGg");
	this.shape_393.setTransform(4027.375,4133.875);

	this.shape_394 = new cjs.Shape();
	this.shape_394.graphics.f("#7D7E77").s().p("AgbAGIAAgLIA3AAIgLALIgZAAIgTAAg");
	this.shape_394.setTransform(4034.175,4133.8875);

	this.shape_395 = new cjs.Shape();
	this.shape_395.graphics.f("#048F17").s().p("AhlASIAAgjIDLAAIAAAjg");
	this.shape_395.setTransform(4373.6,4023.45);

	this.shape_396 = new cjs.Shape();
	this.shape_396.graphics.f("#FFFFFF").s().p("AhlASIAAgjIDLAAIAAAjg");
	this.shape_396.setTransform(4373.6,4019.75);

	this.shape_397 = new cjs.Shape();
	this.shape_397.graphics.f("#FF9A00").s().p("AhlASIAAgjIDLAAIAAAjg");
	this.shape_397.setTransform(4373.6,4015.95);

	this.instance = new lib.Group_1();
	this.instance.setTransform(4375.55,4038.85,1,1,0,0,0,17.1,4.2);

	this.shape_398 = new cjs.Shape();
	this.shape_398.graphics.f("#766F62").s().p("AgFAiIAFhDIAGAAIAABDIgGAAIgFAAg");
	this.shape_398.setTransform(4366.775,4073.675);

	this.shape_399 = new cjs.Shape();
	this.shape_399.graphics.f("#35322B").s().p("AADAEQgVgDgPACIgGAAIAAgLQAEACAIgCQAQAFARABIAiAAIAAAKIglgEg");
	this.shape_399.setTransform(4370.175,4077.9);

	this.shape_400 = new cjs.Shape();
	this.shape_400.graphics.f("#606156").s().p("AgTAIIgfgCIgigDIAAgLIA3AEQAgADAXgBIA7AKg");
	this.shape_400.setTransform(4382.675,4078.5);

	this.shape_401 = new cjs.Shape();
	this.shape_401.graphics.f("#606156").s().p("AhigDIBigDQA5gBArACQhnALhfACg");
	this.shape_401.setTransform(4383.55,4112.0929);

	this.shape_402 = new cjs.Shape();
	this.shape_402.graphics.f("#35322B").s().p("AgkAGIAAgGQAlgDAkgCIAAALg");
	this.shape_402.setTransform(4369.9,4112.275);

	this.shape_403 = new cjs.Shape();
	this.shape_403.graphics.f("#766F62").s().p("AgFAqIAFhUIAGAAIgGBUg");
	this.shape_403.setTransform(4366.175,4082.45);

	this.shape_404 = new cjs.Shape();
	this.shape_404.graphics.f("#35322B").s().p("AhagFIC1AIIi1ADg");
	this.shape_404.setTransform(4375.3,4095.225);

	this.shape_405 = new cjs.Shape();
	this.shape_405.graphics.f("#7C7F65").s().p("AiTBVIgDgcIAGgGIBHg5QAngdAmgQQBRghBBAAIgFBUQgDAyADAjg");
	this.shape_405.setTransform(4350.55,4095.825);

	this.shape_406 = new cjs.Shape();
	this.shape_406.graphics.f("#7C7F65").s().p("AiThcQAyAFBhgHQBmgHAuADIAACsQgYAOgpAAQgvgBgWABQh3AHgkAFg");
	this.shape_406.setTransform(4350.275,4114.7917);

	this.shape_407 = new cjs.Shape();
	this.shape_407.graphics.f("#7D8066").s().p("AgVgWIArAAIgrAsg");
	this.shape_407.setTransform(4280.35,4086.15);

	this.shape_408 = new cjs.Shape();
	this.shape_408.graphics.f("#7D8066").s().p("AikB0IAMjoQA3AEBeADQBwADAkACQAJAAALAGQgNALiEBXQhZA5gmA7IgFAAIgfABIgVgBg");
	this.shape_408.setTransform(4294.55,4071.6625);

	this.shape_409 = new cjs.Shape();
	this.shape_409.graphics.f("#615646").s().p("AgFADIAAgFIALAAIAAAFg");
	this.shape_409.setTransform(4400.3,4066.55);

	this.shape_410 = new cjs.Shape();
	this.shape_410.graphics.f("#606156").s().p("Ah2AAIAAgKIALAAQAcgBA7AGQA4AGAegBIA2ALg");
	this.shape_410.setTransform(4378.6875,4070.25);

	this.shape_411 = new cjs.Shape();
	this.shape_411.graphics.f("#7D7E77").s().p("AD1AaIg+AAQgnABgWgBQjugJicgDIAAgGIAGAAQE7AGDDgBIASjQQADABAIAFQgJBCgFBhIgJCiIgBAZQABARAGAGIgGAGIgGADIgFADg");
	this.shape_411.setTransform(4310.475,4082.45);

	this.shape_412 = new cjs.Shape();
	this.shape_412.graphics.f("#B0AFAA").s().p("AifCkIABgZIAIiiQAGhgAJhDIAjAAQAXgBAMABIBwAJQBGAGAqACQACAIgDAMIgFAUIAAALIgFBEIAAAMIgGBZQhCAAhPAiQgnAQgoAdIhHA5QgGgHAAgQg");
	this.shape_412.setTransform(4351.4051,4082.15);

	this.shape_413 = new cjs.Shape();
	this.shape_413.graphics.f("#B0AFAA").s().p("AkIBpQAmg7BZg5QCFhXAMgLIAoAAIAbADIAWACIBgAAQAQAAA3AGIgRDQIghAAQi8AAkigFg");
	this.shape_413.setTransform(4310.2,4072.7771);

	this.shape_414 = new cjs.Shape();
	this.shape_414.graphics.f("#989387").s().p("AisEiIAAgdIDLgGQADgQgUAEQgVAHgDAAIiiAAIAAg/IBKAAQBggBBmgNQgqgCg6ACIhiADQgkABgmAFIAAhKIDzAAIAAgMIjzAAIAAhPIC1gDIi1gJIAAhDQAMgEB8AHQB1AHACgHQACgIgIgBIgOABQiSgHhZABIAFhVQAPgCAXADIAkAEIAjAEIAfACIBoAAIg8gLQgWAAgggCIg4gEIgiAAQgRgBgRgFIAAhEIDoALIg2gLQgcABg6gGQg6gGgcAAQgBgLACgMQADgQAFgBQAjABB3AJQBfAHA7AAIAMAAQgwENAeEZQgqgBg5ACIhjAFIhBAEQghACgXAAIgJAAg");
	this.shape_414.setTransform(4383.5375,4094.1042);

	this.shape_415 = new cjs.Shape();
	this.shape_415.graphics.f("#606156").s().p("AkMC9IAHgBQAkgFB4gHQAWgBAvABQAogBAYgNIAAisQgtgEhmAHQhhAHgygFIgMAAQgCAAgGgFIgJgGIARgXIAMgFIADAcIEjAAQgCgjADgyIAFhVIAAgGIAGAAQBZgBCTAHIAOgBQAIABgDAIQgCAHh1gHQh8gHgMAEIAABFIAABaID0AAIAAAMIj0AAIAABOIAAA/ICiAAQADAAAWgHQAUgDgDAPIjMAGIAAAdQAaAAAngCIBBgEIAAAGQlAAPh6AHQABgDADgBg");
	this.shape_415.setTransform(4362.2298,4106.0232);

	this.shape_416 = new cjs.Shape();
	this.shape_416.graphics.f("#7C7F65").s().p("AgKAJIATgTIACACIgTATg");
	this.shape_416.setTransform(4458.875,4042.825);

	this.shape_417 = new cjs.Shape();
	this.shape_417.graphics.f("#7C7F65").s().p("AgBgBIAVgVQgEALgOAMIgVAVQADgKAPgNg");
	this.shape_417.setTransform(4452.6,4048.65);

	this.shape_418 = new cjs.Shape();
	this.shape_418.graphics.f("#7C7F65").s().p("AgNALIAZgYIACADIgZAYg");
	this.shape_418.setTransform(4448.95,4053.35);

	this.shape_419 = new cjs.Shape();
	this.shape_419.graphics.f("#B0AFAA").s().p("AhdBSQAZghAGgSQACgFAAgNQABgMABgCQADgFBDggQBIgiAKgJQgBAdABA0IAABSIhtAAIhOAAg");
	this.shape_419.setTransform(4267.5875,4098.3875);

	this.shape_420 = new cjs.Shape();
	this.shape_420.graphics.f("#B0AFAA").s().p("AkKBPIAAiYIIVgGIh3CZQhFgBiKAEQhrADhCAAIgigBg");
	this.shape_420.setTransform(4304.775,4112.8611);

	this.shape_421 = new cjs.Shape();
	this.shape_421.graphics.f("#B0AFAA").s().p("AkbBmIAAiTIAAgLIAtguIAGAAIAAABQCcACDuAJQAWABAngBIA+AAIgGCpIgRAXg");
	this.shape_421.setTransform(4306.4875,4094.1);

	this.shape_422 = new cjs.Shape();
	this.shape_422.graphics.f("#766F62").s().p("AgyBsIgLgEQgIgDACgKIB3gGIAAgoQABgagBgxIAAhNIALAAIAGDAIgHABQgEACAAADQgHAFgHABIgsAAQgbABgRAKg");
	this.shape_422.setTransform(4329.1952,4116.25);

	this.shape_423 = new cjs.Shape();
	this.shape_423.graphics.f("#7C7F65").s().p("AARBSQgkgBgUABQgEgGgLAAIgTABIB2iZIAAgFIAMAAIAIAFQAHAGACAAIAABMQABAxgBAbIgXAAIgiAAg");
	this.shape_423.setTransform(4326.975,4112.5875);

	this.shape_424 = new cjs.Shape();
	this.shape_424.graphics.f("#7D8066").s().p("AhGAKICNgYIAAAFQgoAJgiAHQgmAIgQAAQgNAAAAgFg");
	this.shape_424.setTransform(4436.975,4189.9047);

	this.shape_425 = new cjs.Shape();
	this.shape_425.graphics.f("#7D8066").s().p("AgBAqIgFgZQgDgOACgNQABgLAEgIIAFgNIAGAAQgJAdADA3g");
	this.shape_425.setTransform(4432.3969,4061.45);

	this.shape_426 = new cjs.Shape();
	this.shape_426.graphics.f("#606156").s().p("AgnBQQADgRADgGIAGgSQAKgWAWglIAjg6Ig4CHIgGAFQgHAGgBABIgDALg");
	this.shape_426.setTransform(4436.675,4049.25);

	this.shape_427 = new cjs.Shape();
	this.shape_427.graphics.f("#615646").s().p("ABZAFQAIgogCgCIjGgGIADgDIADgDQAdgFBEAEQBKAFAagDQAHAEgFAeQgCAPgFAXIgFAdQgJgIAIgog");
	this.shape_427.setTransform(4444.792,4059.8738);

	this.shape_428 = new cjs.Shape();
	this.shape_428.graphics.f("#B0AFAA").s().p("AGOBAIg/gBIiwgLIgXAAIkLgUQiigMhrgCIhHgLQB+ggApgKQBggVBLgFQC5gLGEAGIASgBQAKAAADAGIABAAQgDAHgDAQIgGANQgFAIgBAKQgBAOACAOIAFAZQABAIgBAPQgZgEglgBg");
	this.shape_428.setTransform(4386.1,4061.0583);

	this.shape_429 = new cjs.Shape();
	this.shape_429.graphics.f("#606156").s().p("AgBgCQAGACgGADg");
	this.shape_429.setTransform(4433.7125,4161.975);

	this.shape_430 = new cjs.Shape();
	this.shape_430.graphics.f("#606156").s().p("AAAgCQAEACgEADg");
	this.shape_430.setTransform(4423.4875,4137);

	this.shape_431 = new cjs.Shape();
	this.shape_431.graphics.f("#606156").s().p("AgBgCQACgFACADQACADgHAHQgCgEADgEg");
	this.shape_431.setTransform(4436.38,4169.0188);

	this.shape_432 = new cjs.Shape();
	this.shape_432.graphics.f("#606156").s().p("AgCACIgGgSQAJADAIAeQgHgCgEgNg");
	this.shape_432.setTransform(4429,4150.9);

	this.shape_433 = new cjs.Shape();
	this.shape_433.graphics.f("#606156").s().p("AgBAEQgDgEACgFQACgDACAFQAEADgDAGIgCABQAAAAgBAAQAAAAAAgBQAAAAgBAAQAAgBAAgBg");
	this.shape_433.setTransform(4418.7874,4125.9129);

	this.shape_434 = new cjs.Shape();
	this.shape_434.graphics.f("#615646").s().p("AgBAFQgDgFACgEQACgEACAEQAEAEgDAGIgCABQAAAAgBAAQAAAAAAgBQAAAAAAAAQgBgBAAAAg");
	this.shape_434.setTransform(4417.6374,4123.65);

	this.shape_435 = new cjs.Shape();
	this.shape_435.graphics.f("#606156").s().p("AgFgKQAOADgDASQgNgDACgSg");
	this.shape_435.setTransform(4422.4818,4135);

	this.shape_436 = new cjs.Shape();
	this.shape_436.graphics.f("#606156").s().p("AgFgKQANADgCASQgNgDACgSg");
	this.shape_436.setTransform(4431.575,4157.175);

	this.shape_437 = new cjs.Shape();
	this.shape_437.graphics.f("#606156").s().p("AgFgKQANADgCASQgNgDACgSg");
	this.shape_437.setTransform(4430.425,4154.325);

	this.shape_438 = new cjs.Shape();
	this.shape_438.graphics.f("#606156").s().p("AgFgKQANADgCASQgNgDACgSg");
	this.shape_438.setTransform(4434.425,4163.975);

	this.shape_439 = new cjs.Shape();
	this.shape_439.graphics.f("#606156").s().p("AgKgZQAJAGAFASQADAIAEATg");
	this.shape_439.setTransform(4427.025,4146.075);

	this.shape_440 = new cjs.Shape();
	this.shape_440.graphics.f("#606156").s().p("AgFgKQANADgCASQgNgDACgSg");
	this.shape_440.setTransform(4425.325,4141.825);

	this.shape_441 = new cjs.Shape();
	this.shape_441.graphics.f("#606156").s().p("AgFgLQAOAEgDASQgNgDACgTg");
	this.shape_441.setTransform(4432.7318,4160);

	this.shape_442 = new cjs.Shape();
	this.shape_442.graphics.f("#606156").s().p("AgEgKQAMADgCASQgOgEAEgRg");
	this.shape_442.setTransform(4421.3355,4132.175);

	this.shape_443 = new cjs.Shape();
	this.shape_443.graphics.f("#606156").s().p("AgFgKQANADgDASQgMgDACgSg");
	this.shape_443.setTransform(4435.55,4166.825);

	this.shape_444 = new cjs.Shape();
	this.shape_444.graphics.f("#606156").s().p("AgFgKQANADgCASQgNgDACgSg");
	this.shape_444.setTransform(4424.175,4138.975);

	this.shape_445 = new cjs.Shape();
	this.shape_445.graphics.f("#606156").s().p("AgEADQgEgIAAgLQAIAEAFAKQAEAIgBALQgIgEgEgKg");
	this.shape_445.setTransform(4419.9072,4128.75);

	this.shape_446 = new cjs.Shape();
	this.shape_446.graphics.f("#615646").s().p("AhiAAIBigDQA5gDAqACIAAAEQgmAAgSAAIiNAGg");
	this.shape_446.setTransform(4389.225,4122.4972);

	this.shape_447 = new cjs.Shape();
	this.shape_447.graphics.f("#35322B").s().p("AgHEZIAAgFQgfkYAvkOIAAgGIALAAQgwEWAfEbg");
	this.shape_447.setTransform(4399.9787,4094.375);

	this.shape_448 = new cjs.Shape();
	this.shape_448.graphics.f("#606156").s().p("AAAgCQAEACgEADg");
	this.shape_448.setTransform(4297.8375,4047.825);

	this.shape_449 = new cjs.Shape();
	this.shape_449.graphics.f("#606156").s().p("AgKAHIATgNQAEAEgJAFQgHAEgEAAIgDAAg");
	this.shape_449.setTransform(4295.6093,4048.8161);

	this.shape_450 = new cjs.Shape();
	this.shape_450.graphics.f("#7D8066").s().p("AAAgCQAEACgEADg");
	this.shape_450.setTransform(4377.9875,3998.375);

	this.shape_451 = new cjs.Shape();
	this.shape_451.graphics.f("#7D7E77").s().p("AgHAFQgBgEAFgCIAGgEIAGAFIgIAEQgCACgDAAIgDgBg");
	this.shape_451.setTransform(4335.7975,4024.2531);

	this.shape_452 = new cjs.Shape();
	this.shape_452.graphics.f("#606156").s().p("AgCAAQAAAAAAAAQAAAAAAAAQABAAAAgBQABAAAAgBQAAAAAAAAQABAAAAAAQABAAAAAAQAAAAAAAAQABABAAAAQAAABAAAAQAAAAgBABQAAAAgBABIgCABQAAAAAAAAQAAAAgBgBQAAAAAAAAQAAgBAAgBg");
	this.shape_452.setTransform(4401.7731,4050.06);

	this.shape_453 = new cjs.Shape();
	this.shape_453.graphics.f("#606156").s().p("AgDgCQACgDAHgFQgCADAAAJQgCAIgGABQgCgJADgEg");
	this.shape_453.setTransform(4402.55,4048.675);

	this.shape_454 = new cjs.Shape();
	this.shape_454.graphics.f("#606156").s().p("AgFAIIAEgIQABgCAGgGIAAAIQABAEgDADQgBACgDAAg");
	this.shape_454.setTransform(4403.7393,4046.675);

	this.shape_455 = new cjs.Shape();
	this.shape_455.graphics.f("#606156").s().p("AgCgCIAFAAIgFAFIAAgFg");
	this.shape_455.setTransform(4409.125,4038.725);

	this.shape_456 = new cjs.Shape();
	this.shape_456.graphics.f("#606156").s().p("AgCgBIAWgdQgIAQgGARQgGANgTAPQAHgTAKgNg");
	this.shape_456.setTransform(4406.275,4042.675);

	this.shape_457 = new cjs.Shape();
	this.shape_457.graphics.f("#766F62").s().p("AhMBeIAFgTQADgMgCgJQgrgChFgGIhxgJIgkAAQgXABgMgBQgIgFgDgBQg4gFgPAAIhhAAIgVgDIgbgDIALgLIA+AFIAjAEIAfACIBVAAQADAAAtgQQAwgQAKgDQB5gdCDgKQBwgJCOAEIAVgiQAKADgKAPIgLAQICqgEQBmgDBFACIgGARQgEgGgKgBIgRABQmFgFi4ALQhKAEhhAWIioApIBHALQBsADCiAMIELATIAAAGQg7AAhggHIiZgKQgGABgDAQQgCANABAKg");
	this.shape_457.setTransform(4374.45,4059.725);

	this.shape_458 = new cjs.Shape();
	this.shape_458.graphics.f("#606156").s().p("AAAgCQAEACgEADg");
	this.shape_458.setTransform(4394.4875,3988.175);

	this.shape_459 = new cjs.Shape();
	this.shape_459.graphics.f("#766F62").s().p("AgFgFIAKAAQACAJgFABQgGAAgBABg");
	this.shape_459.setTransform(4413.4017,4032.175);

	this.shape_460 = new cjs.Shape();
	this.shape_460.graphics.f("#766F62").s().p("AgHALIAGgLQACgEAHgHIgDAKQgBADgGAJg");
	this.shape_460.setTransform(4409.7,4037.3);

	this.shape_461 = new cjs.Shape();
	this.shape_461.graphics.f("#766F62").s().p("AgFAIIADgHQABgEAHgFQgBAPgEABQgFgBgBABg");
	this.shape_461.setTransform(4412.225,4033.6);

	this.shape_462 = new cjs.Shape();
	this.shape_462.graphics.f("#766F62").s().p("AAAAIIgFAAIAKgPIABAGQABAFgCADQgBAAAAAAQgBABAAAAQgBAAgBAAQAAAAgBAAIAAAAg");
	this.shape_462.setTransform(4411.1417,4035.38);

	this.shape_463 = new cjs.Shape();
	this.shape_463.graphics.f("#615646").s().p("AhsCoIAAgBIDZlOQgNAkgfAuIg2BNQgHAJgSAiQgQAdgKAOQgKAGgCACQgCADATAQQgRgFgPAQIgYAhQgCACABAFIABAGIgMAGIgFAAg");
	this.shape_463.setTransform(4424.325,4014.875);

	this.shape_464 = new cjs.Shape();
	this.shape_464.graphics.f("#B0AFAA").s().p("AiMAIQgFglABgYQAPAFATgGIAcgKQAYgGAFAAIAGADQAHADAGAAICtAAIAABtIAEAJQAEAHgCAEIkWAGIgHg/g");
	this.shape_464.setTransform(4263.028,4114.25);

	this.shape_465 = new cjs.Shape();
	this.shape_465.graphics.f("#606156").s().p("AgBAAIAPgQQgBAIgLAJQgOANgBADQABgJALgIg");
	this.shape_465.setTransform(4466.825,4033.9);

	this.shape_466 = new cjs.Shape();
	this.shape_466.graphics.f("#606156").s().p("AAEgKIAGAAIgTAVg");
	this.shape_466.setTransform(4497.1,4002.075);

	this.shape_467 = new cjs.Shape();
	this.shape_467.graphics.f("#606156").s().p("AAAgCQAEACgEADg");
	this.shape_467.setTransform(4495.6875,4004.075);

	this.shape_468 = new cjs.Shape();
	this.shape_468.graphics.f("#606156").s().p("AgBgCQAFACgFADg");
	this.shape_468.setTransform(4484.3,4016);

	this.shape_469 = new cjs.Shape();
	this.shape_469.graphics.f("#606156").s().p("AgBAAQAXgXAEgEQgHANgRAQIgbAaQAGgNASgPg");
	this.shape_469.setTransform(4480.475,4019.675);

	this.shape_470 = new cjs.Shape();
	this.shape_470.graphics.f("#606156").s().p("AgBgBIAYgYQgFAMgQAPQgUATgEAEQAFgLAQgPg");
	this.shape_470.setTransform(4473.375,4026.8);

	this.shape_471 = new cjs.Shape();
	this.shape_471.graphics.f("#615646").s().p("AhBB9QA8hwBHiPIAAALQgMAmhPCVIgiA/IgGgGg");
	this.shape_471.setTransform(4447.2,4027.65);

	this.shape_472 = new cjs.Shape();
	this.shape_472.graphics.f("#606156").s().p("AAGgNIAqglQgNAYggAdQgqAngIAJg");
	this.shape_472.setTransform(4489.575,4010.05);

	this.shape_473 = new cjs.Shape();
	this.shape_473.graphics.f("#B6A786").s().p("AiWAYQh2hVhLg5QARgKAagBIAtAAQAIgBAGgFQB6gHFAgQICPgGQgXAshCAVQhMARghAOQgQAGgZARQgcASgJALQgXAagCA8QgCAhACA+IjBiNg");
	this.shape_473.setTransform(4359.1,4138.975);

	this.shape_474 = new cjs.Shape();
	this.shape_474.graphics.f("#B6A786").s().p("AiaBkQAEgegGgEQgaADhLgFQhFgEgcAFIA4iHIAGgGIAig+QB9BNCbgPQA3gFBvgfQBkgUBDAcIAAAGQgRAbg2BMQguBCgZAoIl2AcQAFgXACgQgAjlA5IACADIAagaIgDgDgAi0ABQgOAOgEAKIAWgVQAOgMAEgLIgWAUgAh/gyIADADIAUgUIgDgDg");
	this.shape_474.setTransform(4470.525,4048.375);

	this.shape_475 = new cjs.Shape();
	this.shape_475.graphics.f("#989387").s().p("Ah2EAIgMi8IkWAGIAAgMIEWgFQACgFgDgHIgEgIIAAhuIivAAQgGAAgHgDIgGgDIAAgFIAGAAIC8AAIgBhTQAAg0ABgeIAAgGIALAAIAACUIIVAAIAAAGIoVAFIAACZQBFABCJgEQCLgEBFABIATgBQALABAEAGQgJAGgKAAQg6ABidAAQiHAAhPAEIAGBKQALgGAOAAIBvgDQBIgBAmAFQASACAEAPQACAIACAZIgGAAQgGgpgOACIj2AAIALBsg");
	this.shape_475.setTransform(4290.575,4115.125);

	this.shape_476 = new cjs.Shape();
	this.shape_476.graphics.f("#ABB4B1").s().p("AiFg1ID3AAQAOgBAFApQACAKgBAUIgBAfQgSABglgBIg4AAIiPAGg");
	this.shape_476.setTransform(4292.045,4135.2974);

	this.shape_477 = new cjs.Shape();
	this.shape_477.graphics.f("#ABB4B1").s().p("AhaBPQgSgagaghIgvg4IgSgPQgJgIgBgOQApgFBCgFIBsgHQAuAaA6AsQAiAYBCA1IkTAhQgSgHgHgEg");
	this.shape_477.setTransform(4337.775,4148.05);

	this.shape_478 = new cjs.Shape();
	this.shape_478.graphics.f("#ABB4B1").s().p("Ah/BjIgRjAIEWgGIALC7QgtAFgYAAIhkAFQgrACgiAAIgagBg");
	this.shape_478.setTransform(4264.15,4131.9143);

	this.shape_479 = new cjs.Shape();
	this.shape_479.graphics.f("#ABB4B1").s().p("AgQAlQgCgZgCgJQgEgNgSgDQgmgEhHAAIhxAEQgOAAgLAGIgGhKQBPgECIAAQCcAAA6gCQAKAAAKgGQAUAAAkAAIA5AAIAAAoIh3AGQgDAKAIADIAMAEQAbAYAlAbIBDAyQgJAIgXADQg7AGhPACIiIAEQAAgWgGgjg");
	this.shape_479.setTransform(4307.625,4130.15);

	this.shape_480 = new cjs.Shape();
	this.shape_480.graphics.f("#7C7F65").s().p("AgCACIgJgeQAHAMAIAMQAGAKACAWQgJgFgFgVg");
	this.shape_480.setTransform(4442.95,4185);

	this.shape_481 = new cjs.Shape();
	this.shape_481.graphics.f("#7C7F65").s().p("AgBABIgGgUIAFAFQAEADACAFQADAGAAAIIABAMIgJgTg");
	this.shape_481.setTransform(4440.95,4180.15);

	this.shape_482 = new cjs.Shape();
	this.shape_482.graphics.f("#7C7F65").s().p("AgCgDIgDgNQAGALABAFIAEARQgHgLgBgJg");
	this.shape_482.setTransform(4438.4,4173.65);

	this.shape_483 = new cjs.Shape();
	this.shape_483.graphics.f("#7C7F65").s().p("AhnAUIgSAAIAAgLQAIAFALAAIDgghIAAALQgrADg9AIIhnARIgIAAIgKAAg");
	this.shape_483.setTransform(4456.325,4187);

	this.shape_484 = new cjs.Shape();
	this.shape_484.graphics.f("#7C7F65").s().p("AgBAAIgEgNIAFADQADACACAEQABAEAAAFIAAAJIgHgOg");
	this.shape_484.setTransform(4439.5313,4176.75);

	this.shape_485 = new cjs.Shape();
	this.shape_485.graphics.f("#7C7F65").s().p("AgCgFIAFAAIAAALg");
	this.shape_485.setTransform(4436.9875,4170.775);

	this.shape_486 = new cjs.Shape();
	this.shape_486.graphics.f("#B6A786").s().p("Ai5BkQgvgVh0hTQAWg0A7ghQA1gdA+gFQAagDBAAAQBEgBAPAEIgBAAIAGAGIAGALQABACAFAEIACANQACAKAHALIADAOIAIAOIAHAVIAKASIAIAfQAHAUAIAGIAAAFIiNAaQAAAKBCgNIBLgRQAGgBAMABQANABAGgBIBogQQA9gJArgDIAEAFQACAGgPAGQgiAPh9AZQh1AXgxAEQgYACgXAAQhWAAg/gbg");
	this.shape_486.setTransform(4434.0868,4182.0733);

	this.shape_487 = new cjs.Shape();
	this.shape_487.graphics.f("#B6A786").s().p("AhZCrQgBgWgGgLQgJgMgHgMIgBgMQgBgJgCgGQgDgFgFgEIgFgEQABgMgCgHQgCgEgEgDIgFgCIgDgRQgBgGgHgLIgGgGIAAgLQAPgGAdgGQAggGANgEQAvgQBCg2QBLg9AjgRIAECfQACBcgGBCIAAAAIjgAiIgDAAQgJAAgHgFg");
	this.shape_487.setTransform(4453.1235,4170.7821);

	this.shape_488 = new cjs.Shape();
	this.shape_488.graphics.f("#766F62").s().p("AgIADQABgFAHAAQAIAAABAFg");
	this.shape_488.setTransform(4456.3,4119.325);

	this.shape_489 = new cjs.Shape();
	this.shape_489.graphics.f("#606156").s().p("AghADIAAgFIAiABQAVAAAMgHIAAARIgiAAIgCAAQgTAAgMgGg");
	this.shape_489.setTransform(4449.75,4068.8268);

	this.shape_490 = new cjs.Shape();
	this.shape_490.graphics.f("#606156").s().p("AAnAIIhQgFQgxgDgfAIIAAgPIA+AAQAmABAYAEQABgPgBgIIAFAAIAAAYQACABA0gCQAzgDAJAIQgIAEgJABQgYgBgLAAQgTABgGARg");
	this.shape_490.setTransform(4431.875,4068.25);

	this.shape_491 = new cjs.Shape();
	this.shape_491.graphics.f("#766F62").s().p("AiugIIAFgLQANAHAVgBIAiAAIAAgXIEMAzQAKAFgCAEIgEANg");
	this.shape_491.setTransform(4463.3352,4071.1);

	this.shape_492 = new cjs.Shape();
	this.shape_492.graphics.f("#766F62").s().p("AioAuIgFhPIFLgLQALgCAEATQADASgEAEQgGAGiAANIiXAPIgYAFIgPAAQgGABACALg");
	this.shape_492.setTransform(4460.3817,4115.6905);

	this.shape_493 = new cjs.Shape();
	this.shape_493.graphics.f("#766F62").s().p("AisAcIALhOIFFA5QALAEgDAOIgEAag");
	this.shape_493.setTransform(4461.956,4075.9);

	this.shape_494 = new cjs.Shape();
	this.shape_494.graphics.f("#7C7F65").s().p("Ai9AIIAAgFIAFgbIF3gdIgGAOQgEALgDAEIgdAlQgTAYgCARg");
	this.shape_494.setTransform(4472.7875,4064.85);

	this.shape_495 = new cjs.Shape();
	this.shape_495.graphics.f("#766F62").s().p("AilAtQgFgDAAgCIAAhXIFVAOIAAAvIlHAiIgBAAQgDAAgFgDg");
	this.shape_495.setTransform(4459.425,4106.8781);

	this.shape_496 = new cjs.Shape();
	this.shape_496.graphics.f("#B6A786").s().p("AAdBBIgXAAQgIgIgzACQg0ACgCgBIAAgXQgDg4AJgcIADgKQABgDAHgFIDGAGQACACgIApQgIAoAJAHIAAAGIgGARIAAAFQgMAHgVAAIgjgBg");
	this.shape_496.setTransform(4443.4825,4062.025);

	this.shape_497 = new cjs.Shape();
	this.shape_497.graphics.f("#766F62").s().p("AisAwIALhlIFOAzIgIA4g");
	this.shape_497.setTransform(4460.275,4084.75);

	this.shape_498 = new cjs.Shape();
	this.shape_498.graphics.f("#766F62").s().p("AirAHQgCghADgPQACgNAJgCQAEgBAQABQC6AMByAXQAPACgEAWQgFAfADAGIlUARQABgOgCgkg");
	this.shape_498.setTransform(4459.5466,4095.8);

	this.shape_499 = new cjs.Shape();
	this.shape_499.graphics.f("#615646").s().p("AgcEVQgHgGgGgBQgXgBgzAFQg+AHgPAAQggkbAxkWICwALIAAARQgBAfgLA/QgNBEgDAdQgEA3AAA/QgBBCAFA1IAHAsQAEAcABAQICYgFQgfj8A2jsQAGgBAAAIQABAFgCAIQgCAfgNBLQgLBGgCAnQgCAhADBhQAEBuAHAHQABABAYgBIAfAAIAAAGQgTABgsAFQgrAEgVABIg2gBQgngBgFAEQgBABAAAEIAAAEIgBAAQgBAAgFgEg");
	this.shape_499.setTransform(4419.5679,4094.3827);

	this.shape_500 = new cjs.Shape();
	this.shape_500.graphics.f("#989387").s().p("Ah2DaIgGgsQgFg1AAhCQAAhAAFg3QACgcANhEQAMg/ABgfQAggJAxADIBQAFIAGASQAGgRASgBIAjABQg3EiAhDWIgfABQgYABgCgCQgHgHgDhtQgDhhABgiQACgnAMhFQAMhMADgfQABgIAAgEQAAgIgHABQg1DsAfD7IiZAGQAAgRgFgbg");
	this.shape_500.setTransform(4429.3477,4094.6125);

	this.shape_501 = new cjs.Shape();
	this.shape_501.graphics.f("#7D8066").s().p("Aj+D+Qg8gpgdgUQgfgXg7gvQg9gxgfgXQgBg9ABghQADg7AXgcQAJgLAcgSQAZgRAQgGQAhgNBMgSQBCgVAXgsQASAAAmAAIAMAAQAOAAA/gHQAygFAYABQAEABAHAGQAGAGABgCIAAgEQAAgEABgBQAFgEApABIA1ABQAVAAArgFQAsgFAUgBQALgBAXABIALAAIBsgGIARAAIA3gDQAiAAATgCQAEBDABBnIABCqQgiAQhMA9QhDA2gvAQQgNAFggAGQgcAGgQAGIgFAAIgGgGQAIgIgCgEQgDgDgCAFQgDAFACAFQgPgDhFAAQhAAAgaADQg9AFg0AdQg7AhgXA1QgagUg9gngADKCwQACgTgNgDQgDASAOAEgAC/CUQACgTgOgEQgCATAOAEgACwB3QAHgDgHgDgACuBsQADgUgPgDQgCATAOAEgACiBPQADgSgOgEQgDATAOADgACXAzQACgTgOgDQgCASAOAEgACAAIQAFANAGACQgHgegKgDIAGASgAB6gQQgEgTgDgJQgGgSgJgGgABkhJQACgTgOgEQgCAUAOADgABYhmQADgSgOgEQgDATAOADgABKiCQAGgDgGgCgABHiNQADgTgOgEQgDATAOAEgAA8iqQACgTgNgDQgEASAPAEgAAjjUQAFAKAIAEQABgLgEgJQgFgKgJgEQAAAKAEAKgAAaj5QgDAFADAFQADAFACgEQADgFgDgEQgBgBAAgBQgBAAAAgBQAAAAgBAAQAAAAAAAAIgCABgAAOkPQgCAFADAEQADAFACgEQADgFgEgEQAAgBgBgBQAAAAAAAAQgBgBAAAAQAAAAgBAAIgCACg");
	this.shape_501.setTransform(4415.925,4150.35);

	this.shape_502 = new cjs.Shape();
	this.shape_502.graphics.f("#7C7F65").s().p("Ag1B2QhOgEhOgIQgsgGABgEQAxgPBFglIByg9QAGACAGgIQACAAAEgFIAGgCQAEgBAGgDIAFgGIAFgCQAEgBADgDIAJAAQAJAAAEgCIBKglQAsgXAfgLQgDAvALAgQADAKAFAFIAGAIQACAHAEAEIADALIAJALQADAFACABIACACQAAABABAAQAAABABAAQAAABABAAQAAAAABAAIAAAKQAAAHAAAAQgHACgEAEQgIACgEAEIgGAFIgLAGIgGAGIgXALIgFAGIgMAFIgGAGIgNAAQgIABAEALQgMADgdADQgbABgiAAQgqAAg1gCg");
	this.shape_502.setTransform(4266.45,4047.0766);

	this.shape_503 = new cjs.Shape();
	this.shape_503.graphics.f("#7C7F65").s().p("AghAWIkagOQAGgQAhgJQAngNAHgGQBTAECXALIDqAOIAnAAIAmAAQgCAGgPAJIgLAGIgFAGQgJABgJAFIgGAFIgLAGQhwgHiogIg");
	this.shape_503.setTransform(4239.7,4041.55);

	this.shape_504 = new cjs.Shape();
	this.shape_504.graphics.f("#7C7F65").s().p("AFtB5IgsgGQh5gDjzgFQj0gEh5gEQgBg+AZg5QAXg6ArgsIEXAPQCpAKBtAEIjHBqQgLABgFACQgIADABALIGJARIAABKQgJACgKAAQgMAAgOgCg");
	this.shape_504.setTransform(4237.1495,4055.2692);

	this.shape_505 = new cjs.Shape();
	this.shape_505.graphics.f("#7C7F65").s().p("AAPDsIihgEQhlgBg6gHQgcgDgEgIQAKgDADgDIAEgFIAGgGIAMgGIAFgFIAMgGIALgFIAGgHIALgFIAGgGIALgFIALgGIANgFQAJgEABgIIgMAAQgIABgDgBIgCgDIgDgDIgDgCIgDgEIgLgWIgGgMQgPg4AFg3IG/jTIAAAAIAQAXQAKAGgCAPQgGAgAQAgIgHAEQgFACABAFQAFABAEgCIAIgFQBRAvATAVQApAwgzA4QgTAXg6AVQg9AWgVAUQgRAPgWAmQgcAwgHAJIg+gFgAjIB9QAFABAJgFQAKgGgEgEgAipBvQAGgDgGgDg");
	this.shape_505.setTransform(4314.6936,4037);

	this.shape_506 = new cjs.Shape();
	this.shape_506.graphics.f("#B0AFAA").s().p("AoQFmIgegCIgjgEQAHgJAcgwQAWgmARgPQAVgUA9gWQA5gVAUgXQAyg6gpgvQgSgVhPgtQgFACgFgFQgDgCAEgCQgKgUgCgMQgEgRAHgPIAAgBIAAAAIg3gXIAkgfQAygXCuhXQCKhFBXglIFaGdIAAAMQgIAFgBAEIgDAIQgGAHgFAKQgHAGgDAEIgHANIAAAFIAGgFQAHgJABgEIADgKIAFABQAEABACgDQACgCgBgGIgBgHQABgCAGABQAEgCABgPIAIAAQAFgBgCgKIAMgGQAmAAA0AhQBBApASAGQASAGAXACIApADIAGAFIgGAHIgiA6QgYAmgKAWQhGgBhkADIirAEIALgQQALgPgKgDIgVAiQiOgFhxAJQiCALh5AdQgKADgxARQgtAQgCAAgADGDvQAAAAgBABQAAAAgBAAQAAAAAAABQAAAAAAABQAAAEAEgDQABgBAAAAQABgBAAAAQAAgBAAAAQAAgBAAAAIgBgBIgDABgADLDhQgDAEACAKQAIgBABgJQABgKABgDQgIAFgCAEgADZDPIgEAJIAFAAQAEABABgDQADgCgBgGIAAgHQATgQAHgNQAGgRAHgQIgXAcQgKAPgGATQgHAGgBACgAgnkQQAGgCgGgDg");
	this.shape_506.setTransform(4381.825,4025.95);

	this.shape_507 = new cjs.Shape();
	this.shape_507.graphics.f("#7D8066").s().p("AB7FiQgWgCgTgGQgRgGhBgqQg0gggmAAIgBgGQgBgFACgCIAYghQAPgQARAFQgTgQACgDIAMgIQAKgOAQgeQASghAHgLQARgZAlgzQAfgtANgkIjZFOIgGAAQgcABgpgMIhEgXIBWjSIj1AiQgbgigIhAIgQhpIAAgGIGYjAQBtgkCXAwQBXAbCmBEIgkBDQkJAChCgBIkFgFIgwgFQgdgDgUABIgPACQgIACgCAIIHLAGIgbApQgRAYgHAUIgFAEQgBADAAAEQAGABAAgDIAAgJIAFgBQAFgCAFgHQAZghARglID0AAIhmDSQgMAIgBAHIACAHQgEAMgIALQhGCPg9BxIgpgDgAkpifQAFgDgFgDg");
	this.shape_507.setTransform(4424.2,4004.4867);

	this.shape_508 = new cjs.Shape();
	this.shape_508.graphics.f("#B6A786").s().p("AllBSQAHgMAEgLQAhgOBxhAQBcg1A5gNQBVgTB7AiQA5AQCQA4IAAALIhggbQg7gRgmgJQgLgCgagCQgZgCgIgCQgBAAgBgBQgBAAAAgBQAAAAAAgBQAAAAAAgBQAAgDgHABIgGAAIguAAQgegBgQACQhMAHhlA0QiaBRgNAGIAAgLg");
	this.shape_508.setTransform(4489.5625,4006.4094);

	this.shape_509 = new cjs.Shape();
	this.shape_509.graphics.f("#7C7F65").s().p("AmTCHQBPiRAMgpQANgFCahSQBlg1BMgHQARgBAdAAIAvAAIgOAXIAUgXQAHAAgBACQAAABAAAAQAAABAAAAQABABABAAQAAABABAAQAJACAZACQAZACALACQAnAJA6ARIBhAcIAAARIjCEbQhEgchkAVQhtAeg3AFQgZADgYAAQiAAAhohBgAi3CAQgLAKgBAJQABgDAPgNQALgKABgIIgQAPgAh2A5QgPAPgFAMIAZgYQAPgPAFgMIgZAYgAgvgNQgRAQgGANIAbgaQASgQAGgOQgDAFgZAWgAgIgtQAGgDgGgDgAAzh6Ig1BBQAIgJAqgnQAggeAOgYgABpilQAGgDgGgCg");
	this.shape_509.setTransform(4485.025,4020.9093);

	this.shape_510 = new cjs.Shape();
	this.shape_510.graphics.f("#606156").s().p("AEaDVQgogZg1gnIhbhCIgOgQQgIgIgQAAIAAgFQhBg1gigYQg7gsgugaQABgHgEgEIgIgGIhDgyQglgdgbgXIAGAAQBLA5B2BWIDACMQAfAXA9AwQA7AwAfAXg");
	this.shape_510.setTransform(4352.825,4148.35);

	this.shape_511 = new cjs.Shape();
	this.shape_511.graphics.f("#606156").s().p("AhgCRIAAgGIDBkbIAAAcQgJAAgEAGIgIALQg3BKhvCqg");
	this.shape_511.setTransform(4515.725,4023.95);

	this.shape_512 = new cjs.Shape();
	this.shape_512.graphics.f("#7D7E77").s().p("AhgAIQAAgCgCgEIgDgEQAqABA7gCIBmgFIAAALIhjAEIhCACIghgBg");
	this.shape_512.setTransform(4261.575,4142.1281);

	this.shape_513 = new cjs.Shape();
	this.shape_513.graphics.f("#766F62").s().p("AhTB2IAdgmQADgEAEgLIAFgOQAZgoAthBQA2hNARgbIAGAAQAAAMgFAIIhkCWQg5BVgvA+QACgQATgZg");
	this.shape_513.setTransform(4496.1,4054.35);

	this.shape_514 = new cjs.Shape();
	this.shape_514.graphics.f("#7D7E77").s().p("AiRAOQgCgKgDgEQAHAEATAHIETghIAAAGIkZAnQgLgBgEgIg");
	this.shape_514.setTransform(4343.725,4156.025);

	this.shape_515 = new cjs.Shape();
	this.shape_515.graphics.f("#766F62").s().p("ADbBhQgFgLgCgCIgjgiQgVgVgHgTIg2gzQhXACh+AGIjWAIIAAgLQAYgBAtgEICcgHIA3AAQAmABARgBIAAgfQABgVgBgKIAGAAQAGAlgBAUICKgDQBOgDA7gGQAYgDAIgHIAJAFQADAEAAAHIhtAHQhCAEgpAHQABANAJAIIASAPIAvA4QAaAhASAbQgPgIgCgGg");
	this.shape_515.setTransform(4305.0781,4144.95);

	this.shape_516 = new cjs.Shape();
	this.shape_516.graphics.f("#766F62").s().p("AjqFHIkBjDIAGAAQAdAVA8AnQA9AoAaATQB1BVAuAUQBRAjB0gKQAxgEB1gXQB9gZAigPQAPgGgCgGIgFgFIAAgMQAGhCgChdIgEieIgBiqQgBhmgEhFQAIAAAwgKQAqgIAHABQAFAAADAPQACAHgFACIgMADIg0AGQghAEgBAOQgBAKADAPQAEARAAAGQACBkABDAQAADGACBfQACAVgOAHIieAlQhdAWhAAHQgiADggAAQiIAAhqhAg");
	this.shape_516.setTransform(4430.1173,4156.4702);

	this.shape_517 = new cjs.Shape();
	this.shape_517.graphics.f("#35322B").s().p("ABbEJIA0gGIAMgCQAFgCgCgHQgDgPgFAAQgHgCgqAJQgwAJgIABQgTACghABIg3ACQAAgGgIAAQgIAAgBAGIhsAGQgCgLAHgBIAPABIAYgFICXgPQCAgOAGgGQAEgFgEgRQgDgUgLACIlMAMIAGBPQgXgBgLABIAAgGQgSh1AIiIQAHhxAaiKQAIgBAJgFIAWAAIAAAGIgFALIFZAuIAFgOQABgDgJgFIkMg0IAFgRIE+AtQgCAPALA0QAMA5ABAQQAFBEgMBpQgNB8gaApQgQAagwAHIhNALQABgPAhgEgAjRCnQAAADAFADQAFAEADgBIFHgiIAAgwIlUgPgAjGgmQgJABgCANQgDAPACAhQACAkgBAOIFUgRQgDgGAFgfQAEgVgPgEQhygWi6gLIgNgBIgHABgAjMgsIFRAGIAJg6IAAAAIlOgzgAi7iYIFUAWIAFgaQADgOgMgEIlEg6g");
	this.shape_517.setTransform(4463.4152,4094.1);

	this.shape_518 = new cjs.Shape();
	this.shape_518.graphics.f("#766F62").s().p("AjjBsIDhhuQCOhIBRgnIAGAGIAAAGQhXAliKBEQitBWgyAYg");
	this.shape_518.setTransform(4355.4125,4000.375);

	this.shape_519 = new cjs.Shape();
	this.shape_519.graphics.f("#766F62").s().p("AlgBJQAAgHAMgJIAMgGQAtgUBPgqQBCgjAkgNQBqgoCXAnIDGBCIAAARQiQg4g5gQQh7gihVATQg5ANhcA0QhxBBghAOIgBgHg");
	this.shape_519.setTransform(4490.075,4004.3062);

	this.shape_520 = new cjs.Shape();
	this.shape_520.graphics.f("#606156").s().p("AGiADIj1AAQgQAlgZAgQgGAHgEACIgFABQAHgTAQgZIAcgoInLgGQABgIAJgCIAPgBQAUgCAdAEIAvAEIEFAGQBCABEJgDIAkhDQilhEhXgbQiYgwhtAlImXC+IgGgFQA9gdC7hhQCshTBMgGQA8gEBfAbQA0APBjAlQCEAxADAKIiOEdIgMAGg");
	this.shape_520.setTransform(4424.45,3988.7179);

	this.shape_521 = new cjs.Shape();
	this.shape_521.graphics.f("#606156").s().p("AgCAGQAAgFABgBIAEgFIAAAIQAAABAAAAQAAABgBAAQAAABgBAAQgBAAAAAAIgCAAg");
	this.shape_521.setTransform(4435.8438,3997.5361);

	this.shape_522 = new cjs.Shape();
	this.shape_522.graphics.f("#048F17").s().p("AhlASIAAgjIDLAAIAAAjg");
	this.shape_522.setTransform(4179.15,4177.35);

	this.shape_523 = new cjs.Shape();
	this.shape_523.graphics.f("#FFFFFF").s().p("AhlASIAAgjIDLAAIAAAjg");
	this.shape_523.setTransform(4179.15,4173.7);

	this.shape_524 = new cjs.Shape();
	this.shape_524.graphics.f("#FF9A00").s().p("AhlASIAAgjIDLAAIAAAjg");
	this.shape_524.setTransform(4179.15,4169.9);

	this.shape_525 = new cjs.Shape();
	this.shape_525.graphics.f("#B0AFAA").s().p("ABfB0IgagDIiMgCQhZgBg0gCIARjiQCdAED7ANQgrArgYA6QgYA6AAA9IgbgDg");
	this.shape_525.setTransform(4183.975,4053.225);

	this.shape_526 = new cjs.Shape();
	this.shape_526.graphics.f("#606156").s().p("AgFADQgDgCAFgCQADgDAGACQADACgEACQgDACgCAAIgFgBg");
	this.shape_526.setTransform(4239.9916,4094.3874);

	this.shape_527 = new cjs.Shape();
	this.shape_527.graphics.f("#606156").s().p("AgIAAQAAgEARACIAAAFIgJAAQgIAAAAgDg");
	this.shape_527.setTransform(4237.4,4093.8381);

	this.shape_528 = new cjs.Shape();
	this.shape_528.graphics.f("#606156").s().p("ABhALQhigQg6gHIhigKQg8gFgmgJIAXAAQCcAOBPAKQCEAPBkAYIAOACQAKADgGAFQgpgGhzgUg");
	this.shape_528.setTransform(4209.8091,4089.85);

	this.shape_529 = new cjs.Shape();
	this.shape_529.graphics.f("#B0AFAA").s().p("AA5BpIgGAAQgJgBgXgFQgWgFgKgBQgggCgugBIhPgCIAGjAQCCAADNAFQgGAOgTBKQgOA2gWAbIgSARQgLAJgBAJIgOAAIgJAAg");
	this.shape_529.setTransform(4178.575,4075.6625);

	this.shape_530 = new cjs.Shape();
	this.shape_530.graphics.f("#615646").s().p("AgtARIAAghIBbAWIgwALg");
	this.shape_530.setTransform(4055.8,4044.1);

	this.shape_531 = new cjs.Shape();
	this.shape_531.graphics.f("#989387").s().p("AiVAPIgBgUICWgIQBkgHAtgNIALAnQiqAMiNAQQAFgIABgLg");
	this.shape_531.setTransform(4050.375,4088.425);

	this.shape_532 = new cjs.Shape();
	this.shape_532.graphics.f("#606156").s().p("AgBARIgCghIAHAhIgFAAg");
	this.shape_532.setTransform(4225.925,4163.4);

	this.shape_533 = new cjs.Shape();
	this.shape_533.graphics.f("#B0AFAA").s().p("AgJANQhHAAgegCIAIgaIDVAPQgQAKgHAGQgegChDgBg");
	this.shape_533.setTransform(4172.05,4086.775);

	this.shape_534 = new cjs.Shape();
	this.shape_534.graphics.f("#7D7E77").s().p("AjgD6IAinzIAMAAIgEALQgCAHAAAFQAdADAuABIBMABICAAJQBVAGAsACIAAAGQj6gNiegEIgRDiQA0ADBZABICMACIAaADQARADALAAIAAAFIgGAAQjNgFiCAAIgGDBIBPACQAvABAfADIAhAFQAXAFAJABIgHAGIjUgQIgIAbg");
	this.shape_534.setTransform(4182.85,4062.875);

	this.shape_535 = new cjs.Shape();
	this.shape_535.graphics.f("#B0AFAA").s().p("AniEAIgMgoQAXgHA+guQA8guAfgGQAigHBaALQBIAIBAgfQBIgjBrhRICmiGQBhhOBvgTIgiHzIgRAAQjhgMjbADQjEADj2ASQgbgBgNABg");
	this.shape_535.setTransform(4114.325,4063.425);

	this.shape_536 = new cjs.Shape();
	this.shape_536.graphics.f("#7C7F65").s().p("AC/DMQgFgLAAgpQAAgdgYgHQhjgditgUIkZgcQgQgBgggHQgigIgMgBQAHgGAQgLIAFgFIAGAAQAmAJA7AFIBjAJQA6AIBiARQByAUAqAGQAGgFgKgDIgOgDQhjgXiFgQQhQgKibgOQABgIALgJQAQgNADgEQAVgbAOg3QAThKAGgOIAFAAQBQACCVAHQCcAHBIACQB4ADDxACQgFAhgBAsIAABMIsxgRIAIAMIMpALQABALgDAQQgDAWAAAHIAAAGQgKAJhHAiQhFAggDAFQgBAEAAALQAAANgCAFQgHASgZAhIgGAAIgrABIgvgBgABlBQQgFADADACQAGADAFgEQAEgDgDgCIgFgBQgDAAgCACgABGBNQAAAFASgDIAAgFIgJgBQgJAAAAAEg");
	this.shape_536.setTransform(4229.475,4086.17);

	this.shape_537 = new cjs.Shape();
	this.shape_537.graphics.f("#606156").s().p("AgLADIAXgFIAAAFQgPgBgIABg");
	this.shape_537.setTransform(4218.95,4168.8);

	this.shape_538 = new cjs.Shape();
	this.shape_538.graphics.f("#766F62").s().p("AgFAEIgIgOQARAKAKALQgOAAgFgHg");
	this.shape_538.setTransform(4048.125,4125.925);

	this.shape_539 = new cjs.Shape();
	this.shape_539.graphics.f("#606156").s().p("AgCAFQgGgEABgJIAGAEQADADAHAKIgLgEg");
	this.shape_539.setTransform(4045.8433,4123.925);

	this.shape_540 = new cjs.Shape();
	this.shape_540.graphics.f("#606156").s().p("AAlAlQg1gwgagZQAQABANAPIATAXIAlAig");
	this.shape_540.setTransform(4032.175,4112);

	this.shape_541 = new cjs.Shape();
	this.shape_541.graphics.f("#606156").s().p("AAAAAIgFgFIALALIgGgGg");
	this.shape_541.setTransform(4037.575,4116.825);

	this.shape_542 = new cjs.Shape();
	this.shape_542.graphics.f("#606156").s().p("AAAABIgFgDIAFACQADAAADADQgFgBgBgBg");
	this.shape_542.setTransform(4038.725,4117.675);

	this.shape_543 = new cjs.Shape();
	this.shape_543.graphics.f("#606156").s().p("AgLAAQgEgDgEgIIgFgLQAFACALgCQADANAKALQAGAIAOANQgcgPgIgIg");
	this.shape_543.setTransform(4041.85,4120.225);

	this.shape_544 = new cjs.Shape();
	this.shape_544.graphics.f("#7C7F65").s().p("AgCAAQgjgigKgQIAzAwQAeAdAOAYIgygzg");
	this.shape_544.setTransform(4064.025,4111.7);

	this.shape_545 = new cjs.Shape();
	this.shape_545.graphics.f("#606156").s().p("AgEgBQgpglgKgSIBfBkQAFAEAKgDQABABgBAFQgEAEgNACQgIgbgigfg");
	this.shape_545.setTransform(4053.675,4100.925);

	this.shape_546 = new cjs.Shape();
	this.shape_546.graphics.f("#606156").s().p("Aj/AqIgJgJIgNgLQgJgJADgEQAFgFBdgKIBxgNIAFAAQCMgQCsgMQANgBAbABIAAAFIgWAEIgSACQijAJhOAIQgxAFhWAMIiHAQIAXAiQgHgBgFgFg");
	this.shape_546.setTransform(4041.526,4093.8);

	this.shape_547 = new cjs.Shape();
	this.shape_547.graphics.f("#766F62").s().p("Am7AIQD2gRDFgDQDbgDDhAMIAAAFQmbgVncAgg");
	this.shape_547.setTransform(4114.35,4088.2117);

	this.shape_548 = new cjs.Shape();
	this.shape_548.graphics.f("#7D7E77").s().p("AgHgFIADgDIAMANIgCAEg");
	this.shape_548.setTransform(4190.8,4236.25);

	this.shape_549 = new cjs.Shape();
	this.shape_549.graphics.f("#7D7E77").s().p("AgIgFIADgCIAOANIgEACg");
	this.shape_549.setTransform(4189.1,4233.975);

	this.shape_550 = new cjs.Shape();
	this.shape_550.graphics.f("#7D7E77").s().p("AgCAAQgDgCADgDIAFAFQADADgDADIgFgGg");
	this.shape_550.setTransform(4187.6817,4231.575);

	this.shape_551 = new cjs.Shape();
	this.shape_551.graphics.f("#B6A786").s().p("AgcB+QAKgagFgTQgDgRglgdQgkgcgCgXQgGg0BIgpQAngYBMgiIAGA6IAICHIAJCIIhLgBQgrAAgdAHIAQgqg");
	this.shape_551.setTransform(4240.5271,4139.25);

	this.shape_552 = new cjs.Shape();
	this.shape_552.graphics.f("#766F62").s().p("AgFAGIAAgGIAFgCQADgDADAAIAAALg");
	this.shape_552.setTransform(4254.2,4197.4714);

	this.shape_553 = new cjs.Shape();
	this.shape_553.graphics.f("#606156").s().p("AgcgEIAcAAQATABAJgBIAAAAIAAAFIgXAAIgRAEIgDAAQgJAAgEgJg");
	this.shape_553.setTransform(4250.8,4197.9715);

	this.shape_554 = new cjs.Shape();
	this.shape_554.graphics.f("#B6A786").s().p("AAiDbQgWgKACgKIA0gGIhHAAQgFAAgKADIgNADQgIgBgEgHQgGgJgCAAQABgXgDgLIhTkbQAAgGAfgjQAdghAIgGQAHgEAKgBQAUgDA3ABQAzABAbgFQAFBCAOCEQAPCHAFBAIAAALQgCAAgEADIgFADQgJABgTgBIgdAAQAEALALgCIATgEQABAKgSAMQgRAMgJAAIgBAAQgJAAgSgIg");
	this.shape_554.setTransform(4240.825,4178.7264);

	this.shape_555 = new cjs.Shape();
	this.shape_555.graphics.f("#7C7F65").s().p("AAFBaQhAgGgTAAQgKhUgBhbIAFAAIAGAFIAEAGIAHAGIAFADIAHACIAFALQAEAIAFAEQAIAIAdAPIAFAGQgBAKAGADIAMAEIAIAOQAGAHAOAAIAGAGIABAFQACAGACADQAFAGAVATQAQARgRAGQgLADgYAAQgRAAgZgCg");
	this.shape_555.setTransform(4044.9438,4124.9214);

	this.shape_556 = new cjs.Shape();
	this.shape_556.graphics.f("#7C7F65").s().p("AgKCLQgDgCgEgCIgFgCIgLgLIgGgGIglgiIgUgYQgMgOgQgCIgGgFQgsgwgVgUQgOgNgRgEIgGgFIgXgiICHgSQBUgLAzgFQBOgJCjgIIAAAAQACAsgSApQgSAsgiAXQgKACgGgEIhfhjQAKASAoAlQAkAgAIAZQgPAIhGA4Qg6AvgWADIgIAAIgIAAg");
	this.shape_556.setTransform(4040.4402,4104.05);

	this.shape_557 = new cjs.Shape();
	this.shape_557.graphics.f("#B0AFAA").s().p("ACUAfQgtgChUgGIiBgJIhLgBQgvgBgdgDQAAgFADgGIADgLIAAgRQAUABA2gBQA8ADB5ADIAjADIAeACIB4AAQASAAA7AGQgIAGgnALQghAKgGARIgQAAIgMAAg");
	this.shape_557.setTransform(4190.525,4039.2875);

	this.shape_558 = new cjs.Shape();
	this.shape_558.graphics.f("#7C7F65").s().p("AgXByQgFgaAFgkQAJgnACgVIABg1QAAgfAKgVIAcAAIgRDjIghAAg");
	this.shape_558.setTransform(4035.481,4041.85);

	this.shape_559 = new cjs.Shape();
	this.shape_559.graphics.f("#7D8066").s().p("Ap2g9IAKhsQAGhEACgoQADgLAPADIAYAFIBHAAQDmADFYASII9AeIAAARIgLAAQhuAShiBPIioCFQhsBThGAhQg9AehIgIQhagKgjAHQggAHg8AtQg+AvgWAGQguANhjAIIiXAIQADiGAOjWgAnoiEIArgBIAwgLIAAAAIhbgXg");
	this.shape_559.setTransform(4100.125,4059.1769);

	this.shape_560 = new cjs.Shape();
	this.shape_560.graphics.f("#606156").s().p("AgBgCQAGACgGADg");
	this.shape_560.setTransform(4135.8125,4190.375);

	this.shape_561 = new cjs.Shape();
	this.shape_561.graphics.f("#606156").s().p("AhMhOICZCdg");
	this.shape_561.setTransform(4126.85,4181.575);

	this.shape_562 = new cjs.Shape();
	this.shape_562.graphics.f("#606156").s().p("AgCAAQgEgCAEgDIAFAFQAEADgEADIgFgGg");
	this.shape_562.setTransform(4129.7,4153.175);

	this.shape_563 = new cjs.Shape();
	this.shape_563.graphics.f("#606156").s().p("AgCgCQAFAAAAACQgBACgEABg");
	this.shape_563.setTransform(4073.125,4148.35);

	this.shape_564 = new cjs.Shape();
	this.shape_564.graphics.f("#7C7F65").s().p("AgBABIg8g/IB8B2IAAAGQgdgYgjglg");
	this.shape_564.setTransform(4076.8,4124.8);

	this.shape_565 = new cjs.Shape();
	this.shape_565.graphics.f("#606156").s().p("AgBAFQgDgFACgFQACgDACAFQADADgCAGIgCABQAAAAgBAAQAAAAAAgBQAAAAAAAAQgBgBAAAAg");
	this.shape_565.setTransform(4190.225,4113.9916);

	this.shape_566 = new cjs.Shape();
	this.shape_566.graphics.f("#606156").s().p("AA0A7QgEAAgBABIgOgXIhbhgQAZAXAiAkIA5A8IgGgBg");
	this.shape_566.setTransform(4146.6,4200.625);

	this.shape_567 = new cjs.Shape();
	this.shape_567.graphics.f("#606156").s().p("AgSgXQAGgCAGAIIAHAMIAMAMQAHAIgCAJg");
	this.shape_567.setTransform(4132.1132,4156.9789);

	this.shape_568 = new cjs.Shape();
	this.shape_568.graphics.f("#606156").s().p("AgGgDQgDgYALANIADAPIADASQgLAAgDgWg");
	this.shape_568.setTransform(4186.895,4104.6685);

	this.shape_569 = new cjs.Shape();
	this.shape_569.graphics.f("#606156").s().p("AgNgbIAJgCIASA4IgJADg");
	this.shape_569.setTransform(4188.9,4109.9);

	this.shape_570 = new cjs.Shape();
	this.shape_570.graphics.f("#606156").s().p("AgQgjIAJgDIAYBKIgJACg");
	this.shape_570.setTransform(4198.375,4136.15);

	this.shape_571 = new cjs.Shape();
	this.shape_571.graphics.f("#606156").s().p("AgQgjIAJgDIAYBKIgJADg");
	this.shape_571.setTransform(4192.1,4118.5);

	this.shape_572 = new cjs.Shape();
	this.shape_572.graphics.f("#606156").s().p("AgTgrIAJgDIAeBaIgJADg");
	this.shape_572.setTransform(4195.075,4127.7);

	this.shape_573 = new cjs.Shape();
	this.shape_573.graphics.f("#766F62").s().p("ABHCfIhPkgQgCgDgdAHIglAHIAAgGQAagJAHgEIAYgVIAGAAIAFAAIBSEbQADAJAAAZIgEAAIgCAAg");
	this.shape_573.setTransform(4227.775,4181);

	this.shape_574 = new cjs.Shape();
	this.shape_574.graphics.f("#606156").s().p("AgXCXQgEgKgGgCIhbkKICCgLIAAgRIAHAJQAFAHAHABIAOgDQAJgDAGAAIBHAAIjuAXIBnEEQgBABABAIQAAAHgDABIgDAAQgEAAgDgFg");
	this.shape_574.setTransform(4234.85,4212.5461);

	this.shape_575 = new cjs.Shape();
	this.shape_575.graphics.f("#606156").s().p("AgWAFIgGgBIgFgEQAEACAdgFQAcgGAGAJQgbAGgSAAIgLgBg");
	this.shape_575.setTransform(4213.25,4169.7084);

	this.shape_576 = new cjs.Shape();
	this.shape_576.graphics.f("#606156").s().p("AgBAGQgGgJgBgTIAKAWIAHAXIgKgRg");
	this.shape_576.setTransform(4201.6,4145.775);

	this.shape_577 = new cjs.Shape();
	this.shape_577.graphics.f("#606156").s().p("AAJBVIivAdIAAAQIgJgLQgFgIACgJQAiADA5gLQBHgNATgCIhql6QgDgGAGgBIAIAAICeI3QAFAEAxgHQAxgHALAKQgLABgGAFIhbAAQgCABAGATQAEASgIACg");
	this.shape_577.setTransform(4217.4859,4130.4625);

	this.shape_578 = new cjs.Shape();
	this.shape_578.graphics.f("#606156").s().p("AGZDKIgFg5IgIhsQgEg/gGgsImCgLIAAgHQABgGAHABQBFAAB4AFQCIAGA1ABIgFgJQiHgci1gXIk9glQgEgBALApQAJAlgNgOIgIgfQgGgdgEgCIhDgHQhJgHhXgEIAAgGIAXAAQAfACBGABQBEAAAeADQAMABAhAHQAiAIAPABIEXAbQCvAUBkAeQAXAHABAcQgBAqAFAKQAeACA8gBIAAAFIgcAGQgJgHgVABIggAAIAAARQgBAYAEAmIAIA/IAAALIAFA5g");
	this.shape_578.setTransform(4208.15,4108.025);

	this.shape_579 = new cjs.Shape();
	this.shape_579.graphics.f("#606156").s().p("AgBAAQAAgEgBgDIAFAQQgEgGAAgDg");
	this.shape_579.setTransform(4209.575,4168.8);

	this.shape_580 = new cjs.Shape();
	this.shape_580.graphics.f("#B6A786").s().p("AgnB2Qg4iUgTg8QgGgUACgMQAVADAjgJQAHgBAFgEQAHgBAQABIAjgHQAegHACACIBPEhIhWACQg0AAgUgcg");
	this.shape_580.setTransform(4222.9015,4182.5);

	this.shape_581 = new cjs.Shape();
	this.shape_581.graphics.f("#B0AFAA").s().p("AAHCBQg5gugVgUIgUgZQgNgQgPgCIgFgGQgLgMgSgKQgGgLgEgCIgHgEIgGgGQgOgNgGgHQgMgMgCgNQAWgEA7guQBGg4AOgHIAJgDQAGgBADgCIAAAGQAJAQAiAjIA0AyIARASIA9BAQAkAkAcAYQAAAVg0A0QgdAcgsApQgagag0gpg");
	this.shape_581.setTransform(4062.05,4125.65);

	this.shape_582 = new cjs.Shape();
	this.shape_582.graphics.f("#B6A786").s().p("AnfBOQgPgZgegdIg0gvIAAgGIAAgGQAigYASgsQASgpgCgsIASgDIAWgDQHbghGaAWIABAAQBfAFBAAGQgSAPhSAaQhJAYgOAXQgVAfAVAiQAfAxABAGQAKAxhFBHQhCBEg0AHQgqAFgwgWQg6gagYgCQgUgCgpAFQgoAEgWgDQgWgDgigOIg3gYQhEgZgxAnIg8BJg");
	this.shape_582.setTransform(4116.9,4109.0009);

	this.shape_583 = new cjs.Shape();
	this.shape_583.graphics.f("#B0AFAA").s().p("ACxC8Qg7gCgIABQgOAAgHgEQgEgCgJgJIgRgNQgWgkhihQIiMhyQgGgFgOgWIgOgVQATgKAZgRIAqgdQAEgDAAgEIAAgFQACgBAKABIAAAAIALALQABADAFADIEQEQQAEADAHACIA/A/IAAADQABADAEAAQACAHgDACQgCADgeAAIgZAAg");
	this.shape_583.setTransform(4165.8531,4225.4205);

	this.shape_584 = new cjs.Shape();
	this.shape_584.graphics.f("#B0AFAA").s().p("AFaDLQgGgJgchTQgbhNgEgCQgIgCAAAEQgBADADAHQAGAbAXAzQAYA2AHAYQgBAFgQgCQgGgFgIgBQibgNkjgEIAMg+QgLgCgBAEIAAAMIgFAYQgDAPgDAJQgCABgJgGQAAgEgDgBIgDgBIg/g/IgGgDIgFgCQABgIgDgCQgBgCgEAAIgEAAIkMkKIAAgLQAcgIAlgTQAggMAlAQQACABABgFQABgGADgBQAZgHBFAIQA4AGAqAKQBaAWBoBJQB2BRBCAYQALAEAYAEQAZAEAHADQAGACAEAJQAEAIAGgCQAEgBgBgIIAAgIQAGgGBnAUQBWAQAmAKQABAPAHBKQAGA5gCAegAifBiIAPAOIACgDIgOgOgAiwBLIAPAOIACgCIgOgPgAi4A9IAFAGQAEgDgDgDIgGgGQgEADAEADg");
	this.shape_584.setTransform(4205.9118,4225.4543);

	this.shape_585 = new cjs.Shape();
	this.shape_585.graphics.f("#766F62").s().p("AAIBYIAAgGQAQACABgEQgHgZgWg2QgXgygHgaQgCgIAAgCQAAgEAIACQAFACAaBNQAcBRAGAJIAAAGIgRABIgMgBg");
	this.shape_585.setTransform(4236.8708,4237.5269);

	this.shape_586 = new cjs.Shape();
	this.shape_586.graphics.f("#7D7E77").s().p("AgFgEQAEgBAGABQABADgBAHg");
	this.shape_586.setTransform(4153.025,4207.125);

	this.shape_587 = new cjs.Shape();
	this.shape_587.graphics.f("#7D7E77").s().p("AgBAAIgBgCIACABQADABAAADIgBAAQgBAAgBAAQAAAAAAgBQAAAAAAAAQgBgBAAgBg");
	this.shape_587.setTransform(4189.1036,4242.6536);

	this.shape_588 = new cjs.Shape();
	this.shape_588.graphics.f("#7D7E77").s().p("AATAdQjvgLgOAMQgCACABAIQgCABggAAQggABgCgCQgBgBABgIIAAgIQAIgCA7ACQA1ACAEgEQACgBgBgEIAAgEQAKAGABgBQAEgJADgOIAFgYIAAgMQABgEAKACIgLA9QEjAECbANQAHABAGAFIAAAGQhTgIjKgJg");
	this.shape_588.setTransform(4207.275,4241.7692);

	this.shape_589 = new cjs.Shape();
	this.shape_589.graphics.f("#7D7E77").s().p("AgFgCIAFACIAGADQgGgCgFgDg");
	this.shape_589.setTransform(4181.975,4235.825);

	this.shape_590 = new cjs.Shape();
	this.shape_590.graphics.f("#7D7E77").s().p("AgFgFIAEAAQADAAACACQADACgCAHg");
	this.shape_590.setTransform(4180.8906,4234.975);

	this.shape_591 = new cjs.Shape();
	this.shape_591.graphics.f("#606156").s().p("AgDAjIgCgPIAAghIABggQAJAtABAtQgHgCgCgIg");
	this.shape_591.setTransform(4256.4375,4215.1);

	this.shape_592 = new cjs.Shape();
	this.shape_592.graphics.f("#606156").s().p("AgEAtQgBgBAAgdIABglIAAgXIAFAAIAFBaIgHABIgDgBg");
	this.shape_592.setTransform(4255.2917,4200.325);

	this.shape_593 = new cjs.Shape();
	this.shape_593.graphics.f("#766F62").s().p("AgFCDQAFgNAAgEQACgegFg5QgHhJgBgPIAAhFQAJAYACAZIAJBkQAFBAgDAiQgBANgBABIgEAAIgKAAg");
	this.shape_593.setTransform(4258.2313,4236.6875);

	this.shape_594 = new cjs.Shape();
	this.shape_594.graphics.f("#766F62").s().p("AAZFSQgFhAgPiIQgNiEgFhBIAAgGIgJiIIgIiIIALAAIALCIIADAGQADADAAADQAQDRARE+g");
	this.shape_594.setTransform(4252.225,4162);

	this.shape_595 = new cjs.Shape();
	this.shape_595.graphics.f("#7D8066").s().p("AAsCIQhngUgFAGIhnkEIC7gRQgCAKAWAKQATAIAJAAQAIgBARgLQASgMAAgKIAiAAIgBAlQAAAeABABIALAAIAAA5IAAAgIAAAgIABAQQACAHAJADIAAAoIAABEQgngKhVgQg");
	this.shape_595.setTransform(4240.2875,4214.25);

	this.shape_596 = new cjs.Shape();
	this.shape_596.graphics.f("#766F62").s().p("AgBAAIgBgCIAFAAIAAAFQgDAAgBgDg");
	this.shape_596.setTransform(4072.55,4148.35);

	this.shape_597 = new cjs.Shape();
	this.shape_597.graphics.f("#606156").s().p("AgNgKQANgBAHAKIAHANQgJgCgSgUg");
	this.shape_597.setTransform(4090.175,4169.6455);

	this.shape_598 = new cjs.Shape();
	this.shape_598.graphics.f("#606156").s().p("AgEAFQgIgHgBgLQANAKADADIALAOQgLgCgHgHg");
	this.shape_598.setTransform(4086.175,4165.975);

	this.shape_599 = new cjs.Shape();
	this.shape_599.graphics.f("#606156").s().p("AAAACQgVgQgPgQQAPgBAKANIAPATQAFAEAPAGQANAHAAANIglgdg");
	this.shape_599.setTransform(4101.5509,4179.5741);

	this.shape_600 = new cjs.Shape();
	this.shape_600.graphics.f("#606156").s().p("AhdhJIgKgJQgEgGAAgIIBUBIQA1AtAhAbIAtAxQhNg7h8hvg");
	this.shape_600.setTransform(4124,4199.2);

	this.shape_601 = new cjs.Shape();
	this.shape_601.graphics.f("#606156").s().p("AgCAEIgUgXQANABAKAJIATASQADADAAAIQgNgDgMgNg");
	this.shape_601.setTransform(4095.025,4173.925);

	this.shape_602 = new cjs.Shape();
	this.shape_602.graphics.f("#766F62").s().p("AAnArQhPhMgqglIgvgiQgegWgIgUQAIAFAgALIAPAVQAOAWAGAFICLByQBiBQAXAkQg4gnhJhCg");
	this.shape_602.setTransform(4154.975,4226.45);

	this.shape_603 = new cjs.Shape();
	this.shape_603.graphics.f("#766F62").s().p("AgbgNIglglQgDgIASgBIAZABIAAALQAAACgEACQgDAEACAFQAEALANAMQAMAKAMAEIA2A5QhCgwgbgZg");
	this.shape_603.setTransform(4074.7972,4155.675);

	this.shape_604 = new cjs.Shape();
	this.shape_604.graphics.f("#606156").s().p("AA7AqQgtgQgYgQQgjgUgUggIARAOIANAKQAIAEAOAAIAAAJQgBAHABAAQACACAfAAQAfAAADgCIAMAjQgCAGgDAAIgCgBg");
	this.shape_604.setTransform(4178.3,4245.5211);

	this.shape_605 = new cjs.Shape();
	this.shape_605.graphics.f("#766F62").s().p("ABpAnQg2gwgSgOQgsABg9gDIhqgFIALgMQAUABBAAGQA7AEATgGQAPgFgPgSQgVgTgEgFQgDgEgBgFIgCgFIAAgBQAOACAOARIATAZQAVATA6AuQAzApAaAaQAKAIACAOQgegUgsgog");
	this.shape_605.setTransform(4053.8,4137.55);

	this.shape_606 = new cjs.Shape();
	this.shape_606.graphics.f("#606156").s().p("AgeA+Ij6gUIAAgLIARAAQAFAAASAGQARAEAIABIBdAFQA5ACAjAFIgDhDIiDiIICGCEIAJAmIEDAcIAsALIkygdQgNANAtAvQA1A1ACAHg");
	this.shape_606.setTransform(4100.3875,4146.65);

	this.shape_607 = new cjs.Shape();
	this.shape_607.graphics.f("#7D8066").s().p("AK4KmQgYgFgLgEQhDgYh1hRQhqhJhagWQgpgKg4gGQhFgIgaAGQgDACgBAGQAAAFgCgBQgmgRgfANQgkATgcAIQgIgBgDABIg6g9QgigkgZgXIBbBhIAOAXIAAAEQgBAFgDADIgqAdQgaARgTAKQgggMgIgFQgXgVgLgIIgtgwIhWhIIhVhJIhPhDQAAgPgNgHQgPgFgFgEIgQgUQgKgNgPABIgGgGIgBgFIgCgGIgSgSQgMgKgMAAIgMgMIgHgOQgHgKgOABIgMgLIgLgOQgEgEgNgLIgigcIg2g4QgOgGgLgKQgOgLgDgLQgCgFADgEQAEgCAAgCID6AUIBeBXQgCgHg1g0QguguANgNIEzAcIgsgLIkEgcIgJglIiGiFICDCHIADBEQgjgFg5gCIhdgEQgIAAgRgGQgSgFgFAAIgLAAIAAgMQAFAAAAgCQAAgDgFAAIgGAAIgGgGQgDgPgIgIQAsgoAcgcQA1g0AAgWIAAgFIA8hKQAxgnBDAZIA4AYQAhAPAWADQAWADApgFQAqgEAUACQAYACA5AaQAxAVApgEQA0gIBChDQBEhHgJgxQgBgGgegzQgVghAUgfQAPgXBIgYQBRgbASgOIAAgBIBEAHQADACAHAdIAIAfQANAOgJglQgLgpAEABIE+AlQC1AXCHAdIAFAIIi9gHQh2gFhHAAQgHgBgBAGIAAAHIgIAAQgGABADAGIBrF7QgUAChHANQg5AKgigCQgCAIAFAIIAJAMQAAATAGAKIALAQIAGAXIAFARQASA4AQAoIAGALQADALADAGIAFALIAGAXIABAJQAAADAFAFIAFAFIAGABQgCAMAHAVQAVBCA2COQAUAcA1AAIBWgCIAGAAIAAARIiDAMIBbEKQgIgCgYgEgAjlFGQAGgCgGgDgAjwE7IiaifgAkbghIAlAvQABgJgHgIIgMgMIgIgMQgEgGgFAAIgCAAgAkkgvIAGAFQAEgCgEgDIgGgGQgDACADAEgAF7j6IAYBKIAJgDIgYhKgAFYlbIAfBbIAJgDIgfhagAE8mrIAZBLIAJgDIgZhLgAE5m9QgDAFADAGQAEAEABgEQADgFgDgFQgBAAAAgBQgBAAAAgBQAAAAgBAAQAAAAAAAAIgCABgAEgn7IASA6IAKgDIgTg5gAEToZQADAYAMAAIgDgTIgDgPQgEgFgCAAQgFAAACAPg");
	this.shape_607.setTransform(4158.675,4158);

	this.shape_608 = new cjs.Shape();
	this.shape_608.graphics.f("#7D8066").s().p("Ag1EbIifo3IGBAMQAGArAEBAIAHBsQhLAigoAXQhJApAGA0QADAXAjAdQAlAdAEARQAEATgJAZIgRAqQAegGAsAAIBKABIAAAFQgbAGgygBQg4gBgUACQgLgKgxAHQgdAFgOAAQgIAAgCgCg");
	this.shape_608.setTransform(4229.475,4128.2594);

	this.shape_609 = new cjs.Shape();
	this.shape_609.graphics.f("#7D8066").s().p("AhJCZIgGgRQgBgMgEgLQgGgQgFgMIgEgHIgDgFQgVg/gMggIgGgRQgBgMgFgLIgHgXIgKgXIAAgQICvgdIA/DdQAJgCgFgSQgGgTACgBIBbAAQgIAFgeAiQgeAigBAGIgFAAIgIgiIACAiQgTATgFACQgHAFgZAIIgYAGQgFAEgFACQgGgJgdAGQgTAEgJAAQgEAAgBgBg");
	this.shape_609.setTransform(4217.25,4154.375);

	this.shape_610 = new cjs.Shape();
	this.shape_610.graphics.f("#7D7E77").s().p("AgFAIIgRgKQAEACACgIQANAAANAEQARAFgFAHg");
	this.shape_610.setTransform(4186.5806,4250.05);

	this.shape_611 = new cjs.Shape();
	this.shape_611.graphics.f("#7D7E77").s().p("AAZAaIAugXQgkgEhxgNIgGgCIgDgDIAAgGICvAXQAAADgGANIgFAMg");
	this.shape_611.setTransform(4249.375,4248.325);

	this.shape_612 = new cjs.Shape();
	this.shape_612.graphics.f("#B0AFAA").s().p("Ak4AiQAFgIgRgFQgOgEgNAAIgMgiIAAgEQAAgEABgCQANgLDxALQDAAIBcAIQAKABATgBIADADIAGACQByAMAkAFIguAXg");
	this.shape_612.setTransform(4220.0688,4247.5494);

	this.shape_613 = new cjs.Shape();
	this.shape_613.graphics.f("#615646").s().p("AIZAdIo8gdQlZgRjmgFQAEgGAKAAIARABQCCgCC0AHIE3AMIERALQARAAAyAGQAuAEAVAAIBsAAIAZADIAdADIAAAMIgtAAIgdAAg");
	this.shape_613.setTransform(4111.225,4033.3);

	this.shape_614 = new cjs.Shape();
	this.shape_614.graphics.f("#606156").s().p("AgIAGIANgNIAEACIgOANg");
	this.shape_614.setTransform(4206.75,4034.575);

	this.shape_615 = new cjs.Shape();
	this.shape_615.graphics.f("#615646").s().p("AgOARQgFgGARgLQASgNAAgDQACAFgQAOQgNAOgDAAIAAAAg");
	this.shape_615.setTransform(4244.3498,4021.4068);

	this.shape_616 = new cjs.Shape();
	this.shape_616.graphics.f("#615646").s().p("AAhggQgFAOgRASQgQARgaAPg");
	this.shape_616.setTransform(4232.45,4032.05);

	this.shape_617 = new cjs.Shape();
	this.shape_617.graphics.f("#615646").s().p("AgCgBIAcgaQgHAPgQAPIgcAZQAFgPASgOg");
	this.shape_617.setTransform(4239.425,4025.925);

	this.shape_618 = new cjs.Shape();
	this.shape_618.graphics.f("#A1946E").s().p("AgGAEQgDgIAQgFIAAAJQgCAGgBABQgDADgCAAQgDAAgCgGg");
	this.shape_618.setTransform(4341.8858,3923.5607);

	this.shape_619 = new cjs.Shape();
	this.shape_619.graphics.f("#7D8066").s().p("AgKAIIASgSIADACIgTATg");
	this.shape_619.setTransform(4272.425,3978.075);

	this.shape_620 = new cjs.Shape();
	this.shape_620.graphics.f("#7D8066").s().p("AAAgCQAEACgEADg");
	this.shape_620.setTransform(4267.1375,3989.875);

	this.shape_621 = new cjs.Shape();
	this.shape_621.graphics.f("#7D8066").s().p("AAAgCQAEACgEADg");
	this.shape_621.setTransform(4268.2875,3990.425);

	this.shape_622 = new cjs.Shape();
	this.shape_622.graphics.f("#7D8066").s().p("AgCABIgDgDQADABAIgBIAAAFIgEAAQgDAAgBgCg");
	this.shape_622.setTransform(4265.575,3989.3364);

	this.shape_623 = new cjs.Shape();
	this.shape_623.graphics.f("#7C7F65").s().p("AgFADIAAgFQAGgCACAEIADADIgGAAIgFAAg");
	this.shape_623.setTransform(4264.425,3988.7011);

	this.shape_624 = new cjs.Shape();
	this.shape_624.graphics.f("#7D8066").s().p("AgFgEQAGgCADADIACAEIAAAFg");
	this.shape_624.setTransform(4269.525,3991.2386);

	this.shape_625 = new cjs.Shape();
	this.shape_625.graphics.f("#7C7F65").s().p("AgUAOIAnghIAAAAQAFAFgMAJQgOAIgBADQgDAHAHABQAIABgBAFg");
	this.shape_625.setTransform(4262.5235,3986.45);

	this.shape_626 = new cjs.Shape();
	this.shape_626.graphics.f("#615646").s().p("AgEgCQAHgLALABQgEAKgKAGIgNAJQACgDAHgMg");
	this.shape_626.setTransform(4260.725,4006.4708);

	this.shape_627 = new cjs.Shape();
	this.shape_627.graphics.f("#606156").s().p("AgsAqQgBgIAGgGIAKgIIBLg/QgJALghAfQgZAWgMAVIgCABIgCABQgDAAgEgCg");
	this.shape_627.setTransform(4254.7479,4012.125);

	this.shape_628 = new cjs.Shape();
	this.shape_628.graphics.f("#615646").s().p("AgQAJIAvglQADgCAEgHQACgDALgFQgEAMgNAJIgXAQIgaAfQgRASgSAEg");
	this.shape_628.setTransform(4267.85,3999.8);

	this.shape_629 = new cjs.Shape();
	this.shape_629.graphics.f("#615646").s().p("AhKBHICViNQgDASgUAPQgYAPgKAJIgQASQgJAOgIAGQgFAFgXARQgSANgIALIgDAAIgCAAg");
	this.shape_629.setTransform(4282.775,3985.9125);

	this.shape_630 = new cjs.Shape();
	this.shape_630.graphics.f("#7C7F65").s().p("AAdAOQg/gXgVgDQgQgCgTAGQAFgRgIgEQgPgEgKgJIAAgFQAKAFARAEIAYAIIAFAAIBZAkQA6AZAiAMIAAAFIhagig");
	this.shape_630.setTransform(4282.05,3996.125);

	this.shape_631 = new cjs.Shape();
	this.shape_631.graphics.f("#7D8066").s().p("AgCAGQgOgJgGgCIAAgGIAXAKQASAGAEABIAAAFIgFABQgJAAgLgGg");
	this.shape_631.setTransform(4296.275,4001.5211);

	this.shape_632 = new cjs.Shape();
	this.shape_632.graphics.f("#A1946E").s().p("AE1ARQgagGgNgBIk0gLQi1gHh/gDIAAgGIJlARQAoADAoAIQgKAHgQAAIgMgBg");
	this.shape_632.setTransform(4328.1,3920.9125);

	this.shape_633 = new cjs.Shape();
	this.shape_633.graphics.f("#B6A786").s().p("AkpABIgSgFIAsgJQAdgGAPAEQACABADAGQAGAGASgCQAEAAARgHQAOgGAWABQCSAJDnATIBQAGg");
	this.shape_633.setTransform(4323.275,3919.0738);

	this.shape_634 = new cjs.Shape();
	this.shape_634.graphics.f("#615646").s().p("AgEAGIAIgLQADACgDADIgDAGg");
	this.shape_634.setTransform(4227.9818,4036.175);

	this.shape_635 = new cjs.Shape();
	this.shape_635.graphics.f("#766F62").s().p("AhaACIAAgKIC1AGIAAAKQh5gDg8gDg");
	this.shape_635.setTransform(4181.425,4035.9);

	this.shape_636 = new cjs.Shape();
	this.shape_636.graphics.f("#7C7F65").s().p("AAuAtQi0gGiCABIgRAAQgKAAgEAGIgLAAQADgMgOAAQgSACgJgBQgEAAgFgDIgEgDQAQgFBbgoQBEgeAogGQCkgaEvByIAWAHQANAGgCAJIk4gNg");
	this.shape_636.setTransform(4079.6633,4026.4111);

	this.shape_637 = new cjs.Shape();
	this.shape_637.graphics.f("#A1946E").s().p("AD7ClQACgJgNgFIgVgIQkuhzilAaQgoAGhFAfQhaAogRAFQgJgBgPABIgYAAIgNABQgIAAABgGILLkyIgBBJQgBA2AOAGQAPAHAkgDIA2gHQAqAAA/APQBJARAYAWQAfAcAAAzQAAAdgJA7g");
	this.shape_637.setTransform(4090.3234,4015.7);

	this.shape_638 = new cjs.Shape();
	this.shape_638.graphics.f("#B6A786").s().p("AGXD9Qh6gDg8gDQgJAAgUgDIgZgDIhsAAQgVAAgtgFIhDgGQAKg7gBgdQAAg0gfgcQgYgWhIgRQhAgPgqAAIg2AGQgkAEgPgHQgOgGABg2IABhIICBg6QBQgmAxgTIAbgLQASgHAKACIAAAAQAcAFAZAjQAOATAVAlQASAZAkANQAMAFA5AOQBcAXAfA9QADAGALAfQAJAbAIAJQAJAKA0AVQAyAUAPATQAPAUAEAoIABBBg");
	this.shape_638.setTransform(4149.8216,4010.3015);

	this.shape_639 = new cjs.Shape();
	this.shape_639.graphics.f("#7D8066").s().p("AICGqIhmAAQgKgFgHgBQgjABgYgBQgugBAAgKIADgGQADgDgDgCIgJALQiVAJhGgJQgEAAgDgDQgDgDgSAAQgYABgigDIg6gDIgBhBQgDgpgQgTQgOgTgzgUQgzgVgKgKQgIgJgJgbQgLgggDgGQgeg9hdgXQg5gOgMgFQgkgNgSgYQgWglgOgTQgYgjgdgFQADgGAGgEIAMgGQCEhAC3hOQBygwDNhVIAygVQAegMAVAAQAYABAMAKQAKAJAJAYQAMAiAKAzQALA5gDAbQgFAqg6A7Qg2A4ADAeQABAGAHAQQAFANgBAKQgBAEgQAUQgOASADATQAHAqBBAJQAkAFBAAAQA6AFAKAAQACAAACAGQADAGAEABQATAJAyASQAtAQAaANQAHADADgCIACgBQAZAMANALQAPAPAIAXQAIAYgGAeQgHAqAAAKQAAAIAHAVQAGAUgBALQg6gGgTAAgAEtGLQAbgQARgRQAQgSAGgOgABEGFIADADIAOgOIgDgDgAGQErQgRAPgFAPIAdgZQAPgQAHgPIgdAagAHCEAQgRALAFAGQABABAQgPQAPgPgBgFQgBADgSAOg");
	this.shape_639.setTransform(4199.0571,3995.824);

	this.shape_640 = new cjs.Shape();
	this.shape_640.graphics.f("#606156").s().p("AgBAAIAPgQQgBAIgLAJQgOANgBADQABgJALgIg");
	this.shape_640.setTransform(4291.725,3961.2);

	this.shape_641 = new cjs.Shape();
	this.shape_641.graphics.f("#615646").s().p("AAOgMIgMAPQgHAJgIABQAJgMASgNg");
	this.shape_641.setTransform(4306.775,3964.175);

	this.shape_642 = new cjs.Shape();
	this.shape_642.graphics.f("#606156").s().p("AgKAIIASgSIADACIgTATg");
	this.shape_642.setTransform(4284.925,3967.275);

	this.shape_643 = new cjs.Shape();
	this.shape_643.graphics.f("#606156").s().p("AgJAKIAIgLIALgIQACACgGANQgJAEgEAAIgCAAg");
	this.shape_643.setTransform(4287.6347,3964.4847);

	this.shape_644 = new cjs.Shape();
	this.shape_644.graphics.f("#615646").s().p("AgMAKQAAgDACgDIAKgGQALgGACgFQgDALgHAGQgDAEgMAGIAAgEg");
	this.shape_644.setTransform(4295.825,3973.975);

	this.shape_645 = new cjs.Shape();
	this.shape_645.graphics.f("#615646").s().p("AgCgDQAQgSARgFIgeAfIgfAWQAJgJATgVg");
	this.shape_645.setTransform(4301.675,3969);

	this.shape_646 = new cjs.Shape();
	this.shape_646.graphics.f("#606156").s().p("AgNALQgBgMALgEIARgFIgFAKQgFAIgGADIgFABIgGgBg");
	this.shape_646.setTransform(4293.1239,3976.55);

	this.shape_647 = new cjs.Shape();
	this.shape_647.graphics.f("#B6A786").s().p("AEnBjIjPAAIAUgcIgtAcQgYgCiLAIQhlAGg5gfQgNgHghgcQgbgWgWgHQgYgHg4gCQg1gCgcAEIEMh0QAJgDANAAIAXAAIABAAQB+ADC0AHIE1ANQANAAAaAGQAYADAOgJIAMAAQAJgBABAEQhMBZglAuIg0A8QgsgMgKAAgAEUhDQADAKAIgHQABgBABgHIABgJQgRAFADAJg");
	this.shape_647.setTransform(4313.6,3930.7625);

	this.shape_648 = new cjs.Shape();
	this.shape_648.graphics.f("#B6A786").s().p("AAZHsQgugGgXgBQABgLgGgUQgHgVAAgIQAAgKAHgpQAFgfgIgYQgHgXgQgPQgMgLgagMQAMgVAagXQAhgfAJgLIAOgJQAKgGAEgKQgLgBgIALQgHANgCACIhMBAIgKAIQgGAGABAIQgbgNgsgQQgygSgUgJQgEgBgCgGQgDgGgBAAQgKAAg6gFQhAAAgkgFQhBgJgHgqQgDgTAOgSQAQgTAAgFQACgKgGgNQgHgSAAgFQgDgdA2g4QA6g7AEgqQAEgbgLg5QgKg0gMggQgJgZgLgJQgLgKgZgBQgCgIAFgDIAMgFQAtgVBIgcIB2gwQABAaASAqQAVAxADATQAFAaADAnQAGAfAdAaQAsAmBMAaQBKAZA7gCQAFAAALgHQALgHAHgBQArgIA9AVQAHADAMAIIAPAJIAGABIAFgBQAOAdAqARQAaAKAuAHIBYAAQhSBjgrAyIgLAUQgIAMgPAAQgEgBgRgHIgYgKQgjgMg6gYIhZglQAIgLARgNQAYgQAFgFQAHgGALgOIAQgTQAJgJAYgQQAUgOAEgSIiXCNIgYgIQgRgEgKgFIgCgFQgDgDgGACIALALQAKAJAPAEQAIAEgFARQAUgGAQACQAUADBBAYIBaAiQAGACAOAKQAOAHALgCQhQBui1DZIgFAKQgCAHgDADQgXAYgmAAIgBAAgABZA3QgEAHgCACIgxAlIgiAlQATgEARgSIAaggIAYgQQANgJADgMQgLAEgCAEgAA2ACQAGgCgGgDgAArgDQAFgDgFgCgAAZgKQADAEAGgCIAAgGQgIABgDgBIgDgEQgCgEgHACIAAAGIAMAAIACAEgAgWgZIAcAFQABgEgHgCQgIgBADgHQABgCAPgKQAMgIgGgFgABVh3IADADIAUgUIgDgDg");
	this.shape_648.setTransform(4262.7485,3990.5005);

	this.shape_649 = new cjs.Shape();
	this.shape_649.graphics.f("#606156").s().p("AgWDXQASgcASgNIAkg2QgfAEhGgIQhFgIgfAGQgQADgNAQQgOAUgIAHQgFAEgHADIgIADQAOgSAJgIIAagXIAHgDQADgBgCgJIioAAIgLANQgMAOgGACQAJgdAggFQA1gJAGgDQgBAFAFABIAKAAICcAIQBjAEA4AFQADgNALgJIAQgOQARgUAcgnQAdgpANgRQARgUAjgnQAlguBMhbQgCgDgIAAIgMAAQgxgIgfgDIhQgGIAAgGQAUACBIACQA5ABAkAHQAEABAHgBQAFAAgCAJImeH2QAKgOAUghgAkBBbIgFAAIAHgOIAmgaIgjAmQAAABgBAAQAAAAgBABQAAAAgBAAQAAAAgBAAIgBAAg");
	this.shape_649.setTransform(4330.5188,3945.85);

	this.shape_650 = new cjs.Shape();
	this.shape_650.graphics.f("#766F62").s().p("AmkBGQARgRCbg/QCag/AegDQBagKCdAQQBXAICiATIAAAGQjngUiSgJQgXgBgOAGQgRAHgDAAQgSABgGgFQgDgHgCgBQgPgEgcAHIgsAJIARAFIAAAGIgXAAQgOAAgJADIkLBzIgRAGg");
	this.shape_650.setTransform(4303.65,3924.1195);

	this.shape_651 = new cjs.Shape();
	this.shape_651.graphics.f("#7D8066").s().p("ABvEHQgugHgbgKQgogRgOgdQAGgCAFgJIAFgLQAMgGAEgEQAIgHACgMQgDAFgKAGIgMAHQgBADAAADIAAAEIgRAGQgLAFABAMQgDgBgMgIQgNgIgHgDQg8gVgrAIQgHACgLAGQgMAHgEAAQg8AChLgZQhMgagrgmQgdgagHgfQgCgmgFgaQgEgTgUgxQgSgqgBgaQASgIBRgpQBAggAkgKIARgGIAAAAQAbgEA2ACQA4ACAXAHQAXAHAbAXQAhAbANAHQA4AfBkgGQCMgIAYADIAtgcIgUAcIDQAAQAKAAAsALQgNAQgeArQgbAngRAUIgQAOQgLAJgEANQg6gFhigEIibgIIgKAAQgFAAABgGQgIAEg0AIQgfAFgIAbQAFgBALgNIALgNICoAAQACAIgCABIgHADIgbAXQgIAIgPATQgUAPgIAKQAIAAAIgJIAMgQIAIgEQAHgDAGgEQAIgIANgTQANgPARgDQAegGBGAIQBHAHAegFIgkA3QgSAOgTAcQgTAggKANIgGAGQgOAEgQAWQgPAagIAJQgGAIgSASIgZAbgABEBuQgTAWgJAJIAggWIAeggQgRAFgRASgAhrBlIADADIATgUIgCgDgAhHBCIgHAMQACADANgHQAHgNgDgDIgMAIgAgeAiQgLAKgBAJQACgDAPgNQALgKABgIIgRAPgABngnIgGANIAEAAQAEABABgCIAkgng");
	this.shape_651.setTransform(4294.55,3957.6417);

	this.shape_652 = new cjs.Shape();
	this.shape_652.graphics.f("#989387").s().p("AgeAIIAAgRIAgAAQAUgBAJAHIgcAJQgJAEgKAAQgIAAgGgCg");
	this.shape_652.setTransform(4251.625,4108.1028);

	this.shape_653 = new cjs.Shape();
	this.shape_653.graphics.f("#766F62").s().p("AjDAZQBFgKB8gWQBtgSBZgFIAAAFQgPABgfAIQghAHgMABIgLAAIgvADQgeACgQACQglAEg9ALIhiARg");
	this.shape_653.setTransform(3974.2,4033.625);

	this.shape_654 = new cjs.Shape();
	this.shape_654.graphics.f("#7D7E77").s().p("AktAUQgEgCACgKQCHgWChgEQB2gDCzAHQAIABAGAFQgBACgFAEQkegPjHAUQgOABgmAIQghAHgRABIgJAAIgDAAg");
	this.shape_654.setTransform(3884.3525,4036.4925);

	this.shape_655 = new cjs.Shape();
	this.shape_655.graphics.f("#606156").s().p("AAJgCIgKADIgHACQAIgEAJgBg");
	this.shape_655.setTransform(4267,4043.825);

	this.shape_656 = new cjs.Shape();
	this.shape_656.graphics.f("#606156").s().p("AAAAAIgCgCIACACIADADQgBAAAAgBQgBAAAAAAQgBgBAAAAQAAgBAAAAg");
	this.shape_656.setTransform(4291.425,4049.525);

	this.shape_657 = new cjs.Shape();
	this.shape_657.graphics.f("#606156").s().p("AEFgjQhsgFipgJIkXgPIAAgGIAdAAIEYANQCpAJBxAGIhzA+QhFAlgyAOg");
	this.shape_657.setTransform(4234.875,4049.5);

	this.shape_658 = new cjs.Shape();
	this.shape_658.graphics.f("#606156").s().p("AgDgEIAMAAIgEAEQgDADgJADQgEgJAIgBg");
	this.shape_658.setTransform(4281.6721,4057.7375);

	this.shape_659 = new cjs.Shape();
	this.shape_659.graphics.f("#606156").s().p("ADSClQAAgHAEgVQADgSgBgLIspgLIgJgMIMyARIAAhMQABgrAEghQjwgCh3gDQhIgCidgHQiVgHhQgCIAAgFQB6AED0AEQDyAFB6ADQAGAAAlAGQAbADARgDIAAhKImHgRQgBgLAIgDQAFgCALgBQAAAFArAGQBPAIBNAEQBeAEA+gEQAZgBARgFQAEAIAcAEQA6AGBlABIChAEIgLAMIgoAAQgLgGgIAAQglgChxgDQhdgDg4gEIgMDoIA0AAIAAAGIg0AAIAAA5g");
	this.shape_659.setTransform(4255.9,4073.075);

	this.shape_660 = new cjs.Shape();
	this.shape_660.graphics.f("#606156").s().p("AEIFkQgFgFgDgKQgLghADgvQgfAMgsAWIhKAmQgEABgJABIgJAAQAPgLACgGIgnAAQgYABgOgBIjpgOQidgKhOgEQg6gGgTAAIh3AAIgfgDIgjgDIAAgLIAHAAIA5AEQAjACAYgBQASAAADADQAEAEADAAQBGAJCVgKIAGAAQAAALAuABQAYAAAjAAQAHAAAKAFIBmAAQATAAA6AGQAXABAuAGQAoABAWgZQADgDADgHQACgIACgCQCyjVBUhwIAAgGQAPAAAIgMIALgUQArgyBShkIAZgbIAZgaQAHgIAQgbQAPgWAOgEQgGALgGAFIgJAJQhQBqiJCoQixDVgtA6IgpAxQgZAegNAUIAxgEQBxg8CrhSIEeiJIAGAGIgGAKInADUQgFA4APA4IgGgHg");
	this.shape_660.setTransform(4261.85,4008.9);

	this.shape_661 = new cjs.Shape();
	this.shape_661.graphics.f("#606156").s().p("AgKABQAAgGgBgCQADABAIgBIALAAQgBAHgIAEIgNAFQABgBAAgHg");
	this.shape_661.setTransform(4292.85,4050.6375);

	this.shape_662 = new cjs.Shape();
	this.shape_662.graphics.f("#606156").s().p("AgCAAIgDgKIALAVIgIgLg");
	this.shape_662.setTransform(4290.025,4047.525);

	this.shape_663 = new cjs.Shape();
	this.shape_663.graphics.f("#606156").s().p("Ap6MNIgFgDIARjSIkBAOQicAIhlANQhwAOiIAhQhNATinAvIgFAAIAAgGQDchOD2gkIALAAIALAAQD1ggELgCIABgjQAAgXgCgMQgBgKgHgOQgHgPgBgEIAAgMIAiAAIARjjIgdAAQhAgDhZADIiaAGIgLAAIgwgBQgggBgRACIAAgGQBTgFB4gEIDJgFQQunTQynOIBAgbQAkgPAegIIAAAAIgMALQgkALhAAgQhSApgRAHIh2AwQhJAdgsAVIgMAEQgFAEACAIQgVgBgeAMQgiAQgQAGQmwCwjLBiIgMAGQgGAFgDAGQgJgCgSAGIgcAMQgwAThRAlQhfAsghAOIrLEyQgBAGAHABIAOgBIAwAAIAEACQAFADAEABQAJABASgCQAOAAgDAMIg7AAIgYgFQgPgDgDAMQgDAngGBEIgJBsQgNDKgFCTIAAAAQgDAAgDgDg");
	this.shape_663.setTransform(4098.15,4009.4536);

	this.shape_664 = new cjs.Shape();
	this.shape_664.graphics.f("#FEFEFE").s().p("AgCgCIAFAAIgFAFg");
	this.shape_664.setTransform(3642.75,3868.875);

	this.shape_665 = new cjs.Shape();
	this.shape_665.graphics.f("#FEFEFE").s().p("AgBARIgBgSQAAgLAFgEIAAAhg");
	this.shape_665.setTransform(4525.625,4249.175);

	this.instance_1 = new lib.sky();
	this.instance_1.setTransform(647.25,488.4,3.918,3.918,0,0,0,165.2,55);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.shape_665},{t:this.shape_664},{t:this.shape_663},{t:this.shape_662},{t:this.shape_661},{t:this.shape_660},{t:this.shape_659},{t:this.shape_658},{t:this.shape_657},{t:this.shape_656},{t:this.shape_655},{t:this.shape_654},{t:this.shape_653},{t:this.shape_652},{t:this.shape_651},{t:this.shape_650},{t:this.shape_649},{t:this.shape_648},{t:this.shape_647},{t:this.shape_646},{t:this.shape_645},{t:this.shape_644},{t:this.shape_643},{t:this.shape_642},{t:this.shape_641},{t:this.shape_640},{t:this.shape_639},{t:this.shape_638},{t:this.shape_637},{t:this.shape_636},{t:this.shape_635},{t:this.shape_634},{t:this.shape_633},{t:this.shape_632},{t:this.shape_631},{t:this.shape_630},{t:this.shape_629},{t:this.shape_628},{t:this.shape_627},{t:this.shape_626},{t:this.shape_625},{t:this.shape_624},{t:this.shape_623},{t:this.shape_622},{t:this.shape_621},{t:this.shape_620},{t:this.shape_619},{t:this.shape_618},{t:this.shape_617},{t:this.shape_616},{t:this.shape_615},{t:this.shape_614},{t:this.shape_613},{t:this.shape_612},{t:this.shape_611},{t:this.shape_610},{t:this.shape_609},{t:this.shape_608},{t:this.shape_607},{t:this.shape_606},{t:this.shape_605},{t:this.shape_604},{t:this.shape_603},{t:this.shape_602},{t:this.shape_601},{t:this.shape_600},{t:this.shape_599},{t:this.shape_598},{t:this.shape_597},{t:this.shape_596},{t:this.shape_595},{t:this.shape_594},{t:this.shape_593},{t:this.shape_592},{t:this.shape_591},{t:this.shape_590},{t:this.shape_589},{t:this.shape_588},{t:this.shape_587},{t:this.shape_586},{t:this.shape_585},{t:this.shape_584},{t:this.shape_583},{t:this.shape_582},{t:this.shape_581},{t:this.shape_580},{t:this.shape_579},{t:this.shape_578},{t:this.shape_577},{t:this.shape_576},{t:this.shape_575},{t:this.shape_574},{t:this.shape_573},{t:this.shape_572},{t:this.shape_571},{t:this.shape_570},{t:this.shape_569},{t:this.shape_568},{t:this.shape_567},{t:this.shape_566},{t:this.shape_565},{t:this.shape_564},{t:this.shape_563},{t:this.shape_562},{t:this.shape_561},{t:this.shape_560},{t:this.shape_559},{t:this.shape_558},{t:this.shape_557},{t:this.shape_556},{t:this.shape_555},{t:this.shape_554},{t:this.shape_553},{t:this.shape_552},{t:this.shape_551},{t:this.shape_550},{t:this.shape_549},{t:this.shape_548},{t:this.shape_547},{t:this.shape_546},{t:this.shape_545},{t:this.shape_544},{t:this.shape_543},{t:this.shape_542},{t:this.shape_541},{t:this.shape_540},{t:this.shape_539},{t:this.shape_538},{t:this.shape_537},{t:this.shape_536},{t:this.shape_535},{t:this.shape_534},{t:this.shape_533},{t:this.shape_532},{t:this.shape_531},{t:this.shape_530},{t:this.shape_529},{t:this.shape_528},{t:this.shape_527},{t:this.shape_526},{t:this.shape_525},{t:this.shape_524},{t:this.shape_523},{t:this.shape_522},{t:this.shape_521},{t:this.shape_520},{t:this.shape_519},{t:this.shape_518},{t:this.shape_517},{t:this.shape_516},{t:this.shape_515},{t:this.shape_514},{t:this.shape_513},{t:this.shape_512},{t:this.shape_511},{t:this.shape_510},{t:this.shape_509},{t:this.shape_508},{t:this.shape_507},{t:this.shape_506},{t:this.shape_505},{t:this.shape_504},{t:this.shape_503},{t:this.shape_502},{t:this.shape_501},{t:this.shape_500},{t:this.shape_499},{t:this.shape_498},{t:this.shape_497},{t:this.shape_496},{t:this.shape_495},{t:this.shape_494},{t:this.shape_493},{t:this.shape_492},{t:this.shape_491},{t:this.shape_490},{t:this.shape_489},{t:this.shape_488},{t:this.shape_487},{t:this.shape_486},{t:this.shape_485},{t:this.shape_484},{t:this.shape_483},{t:this.shape_482},{t:this.shape_481},{t:this.shape_480},{t:this.shape_479},{t:this.shape_478},{t:this.shape_477},{t:this.shape_476},{t:this.shape_475},{t:this.shape_474},{t:this.shape_473},{t:this.shape_472},{t:this.shape_471},{t:this.shape_470},{t:this.shape_469},{t:this.shape_468},{t:this.shape_467},{t:this.shape_466},{t:this.shape_465},{t:this.shape_464},{t:this.shape_463},{t:this.shape_462},{t:this.shape_461},{t:this.shape_460},{t:this.shape_459},{t:this.shape_458},{t:this.shape_457},{t:this.shape_456},{t:this.shape_455},{t:this.shape_454},{t:this.shape_453},{t:this.shape_452},{t:this.shape_451},{t:this.shape_450},{t:this.shape_449},{t:this.shape_448},{t:this.shape_447},{t:this.shape_446},{t:this.shape_445},{t:this.shape_444},{t:this.shape_443},{t:this.shape_442},{t:this.shape_441},{t:this.shape_440},{t:this.shape_439},{t:this.shape_438},{t:this.shape_437},{t:this.shape_436},{t:this.shape_435},{t:this.shape_434},{t:this.shape_433},{t:this.shape_432},{t:this.shape_431},{t:this.shape_430},{t:this.shape_429},{t:this.shape_428},{t:this.shape_427},{t:this.shape_426},{t:this.shape_425},{t:this.shape_424},{t:this.shape_423},{t:this.shape_422},{t:this.shape_421},{t:this.shape_420},{t:this.shape_419},{t:this.shape_418},{t:this.shape_417},{t:this.shape_416},{t:this.shape_415},{t:this.shape_414},{t:this.shape_413},{t:this.shape_412},{t:this.shape_411},{t:this.shape_410},{t:this.shape_409},{t:this.shape_408},{t:this.shape_407},{t:this.shape_406},{t:this.shape_405},{t:this.shape_404},{t:this.shape_403},{t:this.shape_402},{t:this.shape_401},{t:this.shape_400},{t:this.shape_399},{t:this.shape_398},{t:this.instance},{t:this.shape_397},{t:this.shape_396},{t:this.shape_395},{t:this.shape_394},{t:this.shape_393},{t:this.shape_392},{t:this.shape_391},{t:this.shape_390},{t:this.shape_389},{t:this.shape_388},{t:this.shape_387},{t:this.shape_386},{t:this.shape_385},{t:this.shape_384},{t:this.shape_383},{t:this.shape_382},{t:this.shape_381},{t:this.shape_380},{t:this.shape_379},{t:this.shape_378},{t:this.shape_377},{t:this.shape_376},{t:this.shape_375},{t:this.shape_374},{t:this.shape_373},{t:this.shape_372},{t:this.shape_371},{t:this.shape_370},{t:this.shape_369},{t:this.shape_368},{t:this.shape_367},{t:this.shape_366},{t:this.shape_365},{t:this.shape_364},{t:this.shape_363},{t:this.shape_362},{t:this.shape_361},{t:this.shape_360},{t:this.shape_359},{t:this.shape_358},{t:this.shape_357},{t:this.shape_356},{t:this.shape_355},{t:this.shape_354},{t:this.shape_353},{t:this.shape_352},{t:this.shape_351},{t:this.shape_350},{t:this.shape_349},{t:this.shape_348},{t:this.shape_347},{t:this.shape_346},{t:this.shape_345},{t:this.shape_344},{t:this.shape_343},{t:this.shape_342},{t:this.shape_341},{t:this.shape_340},{t:this.shape_339},{t:this.shape_338},{t:this.shape_337},{t:this.shape_336},{t:this.shape_335},{t:this.shape_334},{t:this.shape_333},{t:this.shape_332},{t:this.shape_331},{t:this.shape_330},{t:this.shape_329},{t:this.shape_328},{t:this.shape_327},{t:this.shape_326},{t:this.shape_325},{t:this.shape_324},{t:this.shape_323},{t:this.shape_322},{t:this.shape_321},{t:this.shape_320},{t:this.shape_319},{t:this.shape_318},{t:this.shape_317},{t:this.shape_316},{t:this.shape_315},{t:this.shape_314},{t:this.shape_313},{t:this.shape_312},{t:this.shape_311},{t:this.shape_310},{t:this.shape_309},{t:this.shape_308},{t:this.shape_307},{t:this.shape_306},{t:this.shape_305},{t:this.shape_304},{t:this.shape_303},{t:this.shape_302},{t:this.shape_301},{t:this.shape_300},{t:this.shape_299},{t:this.shape_298},{t:this.shape_297},{t:this.shape_296},{t:this.shape_295},{t:this.shape_294},{t:this.shape_293},{t:this.shape_292},{t:this.shape_291},{t:this.shape_290},{t:this.shape_289},{t:this.shape_288},{t:this.shape_287},{t:this.shape_286},{t:this.shape_285},{t:this.shape_284},{t:this.shape_283},{t:this.shape_282},{t:this.shape_281},{t:this.shape_280},{t:this.shape_279},{t:this.shape_278},{t:this.shape_277},{t:this.shape_276},{t:this.shape_275},{t:this.shape_274},{t:this.shape_273},{t:this.shape_272},{t:this.shape_271},{t:this.shape_270},{t:this.shape_269},{t:this.shape_268},{t:this.shape_267},{t:this.shape_266},{t:this.shape_265},{t:this.shape_264},{t:this.shape_263},{t:this.shape_262},{t:this.shape_261},{t:this.shape_260},{t:this.shape_259},{t:this.shape_258},{t:this.shape_257},{t:this.shape_256},{t:this.shape_255},{t:this.shape_254},{t:this.shape_253},{t:this.shape_252},{t:this.shape_251},{t:this.shape_250},{t:this.shape_249},{t:this.shape_248},{t:this.shape_247},{t:this.shape_246},{t:this.shape_245},{t:this.shape_244},{t:this.shape_243},{t:this.shape_242},{t:this.shape_241},{t:this.shape_240},{t:this.shape_239},{t:this.shape_238},{t:this.shape_237},{t:this.shape_236},{t:this.shape_235},{t:this.shape_234},{t:this.shape_233},{t:this.shape_232},{t:this.shape_231},{t:this.shape_230},{t:this.shape_229},{t:this.shape_228},{t:this.shape_227},{t:this.shape_226},{t:this.shape_225},{t:this.shape_224},{t:this.shape_223},{t:this.shape_222},{t:this.shape_221},{t:this.shape_220},{t:this.shape_219},{t:this.shape_218},{t:this.shape_217},{t:this.shape_216},{t:this.shape_215},{t:this.shape_214},{t:this.shape_213},{t:this.shape_212},{t:this.shape_211},{t:this.shape_210},{t:this.shape_209},{t:this.shape_208},{t:this.shape_207},{t:this.shape_206},{t:this.shape_205},{t:this.shape_204},{t:this.shape_203},{t:this.shape_202},{t:this.shape_201}]}).wait(1));

	// bg
	this.shape_666 = new cjs.Shape();
	this.shape_666.graphics.lf(["#0172EC","#80D3FF"],[0.651,1],0,-360,0,360).s().p("Ehj/A4QMAAAhwfMDH/AAAMAAABwfg");
	this.shape_666.setTransform(640,360);

	this.timeline.addTween(cjs.Tween.get(this.shape_666).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-638.2,360,5252.7,3890.8999999999996);
// library properties:
lib.properties = {
	id: 'C59462395F362A4094BE7E0A2B183FC4',
	width: 1280,
	height: 720,
	fps: 24,
	color: "#000000",
	opacity: 1.00,
	manifest: [
		{src:"images/Asset2.png?1774799866740", id:"Asset2"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['C59462395F362A4094BE7E0A2B183FC4'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;