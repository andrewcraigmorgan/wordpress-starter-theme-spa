/**
 * Wordpress Gulp File
 *
 * @author Andrew Morgan <andrew.morgan@mtcmedia.co.uk>
 */

/*
 * Get node components and gulp extensions
 */
var fs = require('fs'),
    path = require('path'),
    gulp = require('gulp'),
    concat = require('gulp-concat'),
    rename = require('gulp-rename'),
    terser = require('gulp-terser'),
    less = require('gulp-less'),
    minify_css = require('gulp-clean-css'),
    minify = require('gulp-minify'),
    gutil = require('gulp-util'),
    cond = require('gulp-cond'),
    production = gutil.env.production || process.env.NODE_ENV === 'production';

/**
 * JS task
 *
 * Will collect JS files and concatenate/minify as required
 */

gulp.task('js', function() {
    'use strict';

    var files = JSON.parse(fs.readFileSync('min/dynamic_js.json'));

    return gulp.src(files)
        // Put it all into one file
        .pipe(concat('a.js'))
        // Minify JS
        .pipe(terser())
        // Send to the site's min directory
        .pipe(gulp.dest('min'));
});


/**
 * Styles task
 *
 * Will collect style files and concatenate/minify as required
 */
gulp.task('styles', function() {
    'use strict';

    var files = JSON.parse(fs.readFileSync('min/dynamic_enqueue.json'));

    files.push(path.join('min', 'frontend.css'));

    return gulp.src(files)
        // Concatenate into one file
        .pipe(concat('a.css'))
        // Minify said CSS
        .pipe(minify_css({
            processImport: false
        }))
        // end to the site's min directory
        .pipe(gulp.dest('min'));

});

// Tell gulp that the default task is to run the following tasks
gulp.task('default', ['js', 'styles']);
