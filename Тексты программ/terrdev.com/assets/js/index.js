$(function () {
    $('a[href^="#"]').on('click', function (e) {
        e.preventDefault();
        var target = $(this).attr('href');
        // var header_height = $('header').height() + (parseInt($('header').css('padding-top')) * 2);
        $('html, body').animate({
            scrollTop: $(target).offset().top - 110
        }, 500);
        $('#overlay').removeClass('active');
        $('#menu-popup').removeClass('active');
        $('body').removeClass('fixed');
    });
    $('#section-1 .btn').on('click', function () {
        // var header_height = $('header').height() + (parseInt($('header').css('padding-top')) * 2);
        $('html, body').animate({
            scrollTop: $('#section-2').offset().top - 110
        }, 500);
    });
    $('.mouse-scroll svg').on('click', function () {
        // var header_height = $('header').height() + (parseInt($('header').css('padding-top')) * 2);
        $('html, body').animate({
            scrollTop: $('#section-2').offset().top - 110
        }, 500);
    });
    var $flag_container = $('.flag-container');
    var $dots_block = $('.dots-block');
    var $dots_block_2 = $('.dots-block-2');
    var $dots_block_3 = $('.dots-block-3');
    var $dots_block_4 = $('.dots-block-4');
    $.each($dots_block.find('svg circle'), function (index, element) {
        var length = $dots_block.find('svg circle').length;
        var index_of = index + 1;
        var delay = index * 0.15;
        var eq = length - index_of;
        if (eq < 0){
            eq = 0;
        }
        $dots_block.find('svg circle').eq(eq).attr('style', 'animation-delay: ' + delay + 's;');
    });
    $.each($dots_block_2.find('svg circle'), function (index, element) {
        var length = $dots_block_2.find('svg circle').length;
        var index_of = index + 1;
        var delay = index * 0.15;
        var eq = length - index_of;
        if (eq < 0){
            eq = 0;
        }
        $dots_block_2.find('svg circle').eq(eq).attr('style', 'animation-delay: ' + delay + 's;');
    });
    $.each($dots_block_3.find('svg circle'), function (index, element) {
        var length = $dots_block_3.find('svg circle').length;
        var index_of = index + 1;
        var delay = index * 0.15;
        var eq = length - index_of;
        if (eq < 0){
            eq = 0;
        }
        $dots_block_3.find('svg circle').eq(eq).attr('style', 'animation-delay: ' + delay + 's;');
    });
    $.each($dots_block_4.find('svg circle'), function (index, element) {
        var length = $dots_block_4.find('svg circle').length;
        var index_of = index + 1;
        var delay = index * 0.15;
        var eq = length - index_of;
        if (eq < 0){
            eq = 0;
        }
        $dots_block_4.find('svg circle').eq(eq).attr('style', 'animation-delay: ' + delay + 's;');
    });
    var $map_block = $('.map-block');
    $.each($map_block.find('svg circle'), function (index, element) {
        var length = $map_block.find('svg circle').length;
        var index_of = index + 1;
        var delay = index * 0.02;
        var eq = length - index_of;
        if (eq < 0){
            eq = 0;
        }
        $map_block.find('svg circle').eq(index).attr('style', 'animation-delay: ' + delay + 's;');
    });
    $.each($flag_container.find('.flag-col'), function (index, element) {
        var delay = index * 0.2;
        $(element).attr('style', 'animation-delay: ' + delay + 's;');
    });

    $(window).on('load scroll', function () {
        var header = $('header');
        var break_point = $('#section-1 h1');
        var scrollTop = $(this).scrollTop();
        if (!$(header).hasClass('.delay')) {
            if (scrollTop >= $(break_point).offset().top - ($(break_point).height() )) {
                $(header).addClass('styled');
                $(header).addClass('center');
            } else {
                $(header).removeClass('center');
                $(header).removeClass('styled');
            }
        }
    });
    $(window).on('load resize', function () {
        var menu_margin = Math.abs(parseInt($('.container').css('margin-left')));

        if ($(this).width() > 1170) {
            $('#menu-popup .body').css({'padding-left': menu_margin+'px'});
            var height = $('#about').height();
            var left_width = Math.abs(parseInt($('#section-10 .left-block').css('width')));
            var right_margin = Math.abs(parseInt($('#section-10 .left-block').css('margin-right')));
            var left_margin = Math.abs(parseInt($('#section-10 .container').css('margin-left')));
            var total_width = $('#section-10').width();
            var right_width = parseFloat(total_width) - parseFloat(left_width) - parseFloat(left_margin) - parseFloat(right_margin);
            $('#section-10 .right-block #map').css({'width': right_width+'px', 'height' : height+'px', 'right' : -left_margin+'px'});
        }else{
            $('#section-10 .right-block #map').css({'width': '100%', 'right' : ''});
            $('#menu-popup .body').css({'padding-left': '15px'});
        }
    });

    $(".modal-window .modal-close").click(function(e) {
        e.preventDefault();
        $.fancybox.close();
        $("form").trigger("reset");
    });
    $('#overlay').on('click', function () {
        $('#overlay').toggleClass('active');
        $('#menu-popup').toggleClass('active');
        $('body').toggleClass('fixed');
    });
    $('.menu-icon').on('click', function () {
        $('#overlay').toggleClass('active');
        $('#menu-popup').toggleClass('active');
        $('body').toggleClass('fixed');
    });
    $(window).on('load', function () {
        if ($('#map').length) {
            ymaps.ready(function () {
                var myMap = new ymaps.Map('map', {
                    center: [55.779440, 37.600484],
                    zoom: 14
                });

                myPlacemark = new ymaps.Placemark([55.780891, 37.580984], {
                    balloonContentHeader: "",
                    balloonContentBody: "",
                    balloonContentFooter: "",
                    hintContent: ""
                }, {
                    preset: 'islands#icon',
                    iconColor: '#F1393D'
                });
                ymaps.modules.require(['geoObject.Arrow'], function (Arrow) {
                    arrow = new Arrow([[55.783584, 37.614094], [55.780891, 37.580984]], null, {
                        geodesic: true,
                        strokeWidth: 2,
                        opacity: 1,
                        strokeColor: '#E00B13',
                        strokeStyle: 'solid'
                    });
                    myMap.geoObjects.add(arrow);
                });

                myMap.behaviors.disable("scrollZoom");
                myMap.controls.remove('trafficControl');
                myMap.controls.remove('typeSelector');
                myMap.controls.remove('fullscreenControl');
                myMap.controls.remove('rulerControl');
                myMap.controls.remove('geolocationControl');
                myMap.controls.remove('searchControl');
                myMap.geoObjects.add(myPlacemark);
                myMap.events.add('boundschange', function (e) {
                    myMap.geoObjects.remove(arrow);
                    var newBounds = e.get('newBounds');
                    ymaps.modules.require(['geoObject.Arrow'], function (Arrow) {
                        arrow = new Arrow([newBounds[1], [55.780891, 37.580984]], null, {
                            geodesic: true,
                            strokeWidth: 2,
                            opacity: 1,
                            strokeColor: '#E00B13',
                            strokeStyle: 'solid'
                        });
                        myMap.geoObjects.add(arrow);
                    });
                    var newZoom = e.get('newZoom');
                    oldZoom = e.get('oldZoom');
                    if (newZoom == 12) {
                        $('.img_for_map').css({'max-width': '50%'});
                    }
                    if (newZoom == 13) {
                        $('.img_for_map').css({'max-width': '45%'});
                    }
                    if (newZoom == 14) {
                        $('.img_for_map').css({'max-width': '40%'});
                    }
                    if (newZoom == 15) {
                        $('.img_for_map').css({'max-width': '35%'});
                    }
                    if (newZoom == 16) {
                        $('.img_for_map').css({'max-width': '30%'});
                    }
                });
            });
            /*
 * Класс, позволяющий создавать стрелку на карте.
 * Является хелпером к созданию полилинии, у которой задан специальный оверлей.
 * При использовании модулей в реальном проекте рекомендуем размещать их в отдельных файлах.
 */
            ymaps.modules.define("geoObject.Arrow", [
                'Polyline',
                'overlay.Arrow',
                'util.extend'
            ], function (provide, Polyline, ArrowOverlay, extend) {
                /**
                 * @param {Number[][] | Object | ILineStringGeometry} geometry Геометрия ломаной.
                 * @param {Object} properties Данные ломаной.
                 * @param {Object} options Опции ломаной.
                 * Поддерживается тот же набор опций, что и в классе ymaps.Polyline.
                 * @param {Number} [options.arrowAngle=20] Угол в градусах между основной линией и линиями стрелки.
                 * @param {Number} [options.arrowMinLength=3] Минимальная длина стрелки. Если длина стрелки меньше минимального значения, стрелка не рисуется.
                 * @param {Number} [options.arrowMaxLength=20] Максимальная длина стрелки.
                 */
                var Arrow = function (geometry, properties, options) {
                    return new Polyline(geometry, properties, extend({}, options, {
                        lineStringOverlay: ArrowOverlay
                    }));
                };
                provide(Arrow);
            });

            /*
             * Класс, реализующий интерфейс IOverlay.
             * Получает на вход пиксельную геометрию линии и добавляет стрелку на конце линии.
             */
            ymaps.modules.define("overlay.Arrow", [
                'overlay.Polygon',
                'util.extend',
                'event.Manager',
                'option.Manager',
                'Event',
                'geometry.pixel.Polygon'
            ], function (provide, PolygonOverlay, extend, EventManager, OptionManager, Event, PolygonGeometry) {
                var domEvents = [
                        'click',
                        'contextmenu',
                        'dblclick',
                        'mousedown',
                        'mouseenter',
                        'mouseleave',
                        'mousemove',
                        'mouseup',
                        'multitouchend',
                        'multitouchmove',
                        'multitouchstart',
                        'wheel'
                    ],

                    /**
                     * @param {geometry.pixel.Polyline} pixelGeometry Пиксельная геометрия линии.
                     * @param {Object} data Данные оверлея.
                     * @param {Object} options Опции оверлея.
                     */
                    ArrowOverlay = function (pixelGeometry, data, options) {
                        // Поля .events и .options обязательные для IOverlay.
                        this.events = new EventManager();
                        this.options = new OptionManager(options);
                        this._map = null;
                        this._data = data;
                        this._geometry = pixelGeometry;
                        this._overlay = null;
                    };

                ArrowOverlay.prototype = extend(ArrowOverlay.prototype, {
                    // Реализовываем все методы и события, которые требует интерфейс IOverlay.
                    getData: function () {
                        return this._data;
                    },

                    setData: function (data) {
                        if (this._data != data) {
                            var oldData = this._data;
                            this._data = data;
                            this.events.fire('datachange', {
                                oldData: oldData,
                                newData: data
                            });
                        }
                    },

                    getMap: function () {
                        return this._map;
                    },

                    setMap: function (map) {
                        if (this._map != map) {
                            var oldMap = this._map;
                            if (!map) {
                                this._onRemoveFromMap();
                            }
                            this._map = map;
                            if (map) {
                                this._onAddToMap();
                            }
                            this.events.fire('mapchange', {
                                oldMap: oldMap,
                                newMap: map
                            });
                        }
                    },

                    setGeometry: function (geometry) {
                        if (this._geometry != geometry) {
                            var oldGeometry = geometry;
                            this._geometry = geometry;
                            if (this.getMap() && geometry) {
                                this._rebuild();
                            }
                            this.events.fire('geometrychange', {
                                oldGeometry: oldGeometry,
                                newGeometry: geometry
                            });
                        }
                    },

                    getGeometry: function () {
                        return this._geometry;
                    },

                    getShape: function () {
                        return null;
                    },

                    isEmpty: function () {
                        return false;
                    },

                    _rebuild: function () {
                        this._onRemoveFromMap();
                        this._onAddToMap();
                    },

                    _onAddToMap: function () {
                        // Военная хитрость - чтобы в прозрачной ломаной хорошо отрисовывались самопересечения,
                        // мы рисуем вместо линии многоугольник.
                        // Каждый контур многоугольника будет отвечать за часть линии.
                        this._overlay = new PolygonOverlay(new PolygonGeometry(this._createArrowContours()));
                        this._startOverlayListening();
                        // Эта строчка свяжет два менеджера опций.
                        // Опции, заданные в родительском менеджере,
                        // будут распространяться и на дочерний.
                        this._overlay.options.setParent(this.options);
                        this._overlay.setMap(this.getMap());
                    },

                    _onRemoveFromMap: function () {
                        this._overlay.setMap(null);
                        this._overlay.options.setParent(null);
                        this._stopOverlayListening();
                    },

                    _startOverlayListening: function () {
                        this._overlay.events.add(domEvents, this._onDomEvent, this);
                    },

                    _stopOverlayListening: function () {
                        this._overlay.events.remove(domEvents, this._onDomEvent, this);
                    },

                    _onDomEvent: function (e) {
                        // Мы слушаем события от дочернего служебного оверлея
                        // и прокидываем их на внешнем классе.
                        // Это делается для того, чтобы в событии было корректно определено
                        // поле target.
                        this.events.fire(e.get('type'), new Event({
                            target: this
                            // Свяжем исходное событие с текущим, чтобы все поля данных дочернего события
                            // были доступны в производном событии.
                        }, e));
                    },

                    _createArrowContours: function () {
                        var contours = [],
                            mainLineCoordinates = this.getGeometry().getCoordinates(),
                            arrowLength = calculateArrowLength(
                                mainLineCoordinates,
                                this.options.get('arrowMinLength', 3),
                                this.options.get('arrowMaxLength', 20)
                            );
                        contours.push(getContourFromLineCoordinates(mainLineCoordinates));
                        // Будем рисовать стрелку только если длина линии не меньше длины стрелки.
                        if (arrowLength > 0) {
                            // Создадим еще 2 контура для стрелочек.
                            var lastTwoCoordinates = [
                                    mainLineCoordinates[mainLineCoordinates.length - 2],
                                    mainLineCoordinates[mainLineCoordinates.length - 1]
                                ],
                                // Для удобства расчетов повернем стрелку так, чтобы она была направлена вдоль оси y,
                                // а потом развернем результаты обратно.
                                rotationAngle = getRotationAngle(lastTwoCoordinates[0], lastTwoCoordinates[1]),
                                rotatedCoordinates = rotate(lastTwoCoordinates, rotationAngle),

                                arrowAngle = this.options.get('arrowAngle', 20) / 180 * Math.PI,
                                arrowBeginningCoordinates = getArrowsBeginningCoordinates(
                                    rotatedCoordinates,
                                    arrowLength,
                                    arrowAngle
                                ),
                                firstArrowCoordinates = rotate([
                                    arrowBeginningCoordinates[0],
                                    rotatedCoordinates[1]
                                ], -rotationAngle),
                                secondArrowCoordinates = rotate([
                                    arrowBeginningCoordinates[1],
                                    rotatedCoordinates[1]
                                ], -rotationAngle);

                            contours.push(getContourFromLineCoordinates(firstArrowCoordinates));
                            contours.push(getContourFromLineCoordinates(secondArrowCoordinates));
                        }
                        return contours;
                    }
                });

                function getArrowsBeginningCoordinates (coordinates, arrowLength, arrowAngle) {
                    var p1 = coordinates[0],
                        p2 = coordinates[1],
                        dx = arrowLength * Math.sin(arrowAngle),
                        y = p2[1] - arrowLength * Math.cos(arrowAngle);
                    return [[p1[0] - dx, y], [p1[0] + dx, y]];
                }

                function rotate (coordinates, angle) {
                    var rotatedCoordinates = [];
                    for (var i = 0, l = coordinates.length, x, y; i < l; i++) {
                        x = coordinates[i][0];
                        y = coordinates[i][1];
                        rotatedCoordinates.push([
                            x * Math.cos(angle) - y * Math.sin(angle),
                            x * Math.sin(angle) + y * Math.cos(angle)
                        ]);
                    }
                    return rotatedCoordinates;
                }

                function getRotationAngle (p1, p2) {
                    return Math.PI / 2 - Math.atan2(p2[1] - p1[1], p2[0] - p1[0]);
                }

                function getContourFromLineCoordinates (coords) {
                    var contour = coords.slice();
                    for (var i = coords.length - 2; i > -1; i--) {
                        contour.push(coords[i]);
                    }
                    return contour;
                }

                function calculateArrowLength (coords, minLength, maxLength) {
                    var linePixelLength = 0;
                    for (var i = 1, l = coords.length; i < l; i++) {
                        linePixelLength += getVectorLength(
                            coords[i][0] - coords[i - 1][0],
                            coords[i][1] - coords[i - 1][1]
                        );
                        if (linePixelLength / 3 > maxLength) {
                            return maxLength;
                        }
                    }
                    var finalArrowLength = linePixelLength / 3;
                    return finalArrowLength < minLength ? 0 : finalArrowLength;
                }

                function getVectorLength (x, y) {
                    return Math.sqrt(x * x + y * y);
                }

                provide(ArrowOverlay);
            });
        }
    });
});
function modal_open(source) {
    $.fancybox.close();
    $.fancybox.open({
        src: "#" + source,
        type: "inline",
        buttons: false,
        animationEffect: "slide",
        animationDuration: 500,
        touch: false,
        beforeShow: function(instance, current) {
            setTimeout(function() {
                $("#" + source).addClass("insight");
                $("#" + source)
                    .find(".errorMessage")
                    .remove();
            }, 300);
        },
        beforeClose: function(instance, current) {
            $("#" + source).removeClass("insight");
        }
    });
}
