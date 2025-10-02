**Setting up our Weather App.**

**Importing our font.
-Head over to google fonts and select whichever font you want to use, the click on 'get code'.
-Choose the import option.
-Copy that code then embed it in our 'index.css'.
-The copy the line with the 'font-family' and still add it to our index.css.

**Images
public vs assets folder.
-Public: images kept here are those that do not need optimization.
-Stores static files that do not change often;favicons, logos, files referenced in HTML meta tags, large assets that do not need processing and files needed at specific URLs; social media preview pages.
-Assets: images kept here are:
component-specific pages, images needing optimization; photos for galleries, background images, dynamic image loading and SVG files that one would want to import as components.
-This stores most images in my app, icons and UI elements and anything else benefitting from optimization. 

**Actually building our app.
1.We define our data in a single component, at first before using API keys, our main focus is creating our UI.
-At this stage, our app uses the static data we have filled in.
2.Style our component using a single CSS file.

**Making our app responsive.
-This is where our API will shine.  

**Storing our API key.
Create a '.env' file where we will store the key.
-In this file, all variables should be named like so: 'VITE_NAMEOFCHOICE = "your api key" '

**Calling our API key.
-We head over to our main component.
-As we will be searching the weather data by a city's name, we want to select that option on OpenWeatherMap, the docs provide a clear guide on this.

**useEffect
-This is our way of handling the 'side effects', anything happening after our component renders.
-Some of the things that could happen after our component appears on the screen include:
    1.Fetching data from APIs.
    2.Setting up subscriptions.
    3.Timers (setTimeout, setInterval)
    4.Manually updating the DOM.
    5.Reading from localStorage.
Syntax:
    '
    useEffect(()=>{
        //block of code running after our component renders
    }, [])
    //dependency array declared above, after our code
    '
-So what is the dependency array?
-It is the second argument telling React when to re-run the effect.
-Without it, our effect would run after every single render.
-The 3 modes of dependecy arrays:
    1.Empty array - this one will only run once.
Use case: loading initial data, setup that should happen only once.
    2.With dependencies [value] - run when this changes.
Use case: searching when user types, updating when props change.
    3.No array - rarely used, usually a bug.
*Common useEffect patterns:
    1.Data fetching.
        '
        useEffect(()=> {
            fetchData()
            //load data when component renders
        }, [])
        '
    2.Running on state changes.
        '
        useEffect(()=> {
            if(searchQuery) {
                searchWeather(searchQuery)
            }
        }, [searchQuery]);
        //this code will run only when our searchQuery changes
        '

**Updating our UI.
When creating our component, we added static data to give our app it's structure, now we want to make it such that the UI updates with whatever city the user inputs.
-Create a state variable that will store all the data coming from our API.
-Now set the function of our state variable to be equal to the properties we want, the properties structure can be found in our console.
-The only data that is special is our icon, so for this one, we get the icon's id, now what we need to do is fetch our id, but how?
-Create a variable icon that will fetch the ids from our API.
-Create an object where we store the respective codes and the names of the icons that we own.
-Remember to update our static data, like so, remember to structure our data in such a way that we are referencing our state variable.

**Fetching data as per the city's name in the input box.
-We wil be using another React hooks 'useRef'
-Reference this in our input, so it will look something like:
    '
    const inputRef = useRef()
    '
Then in our input field, reference it like so: 
   'ref={inputRef}'
-The to our search button, add the onClick attribute such that, every time our user clicks on this button, it will get the city's name.
    '
    onClick{()=> search(inputRef.current.value)}
    '
    //the search function is the asynchronous function that is used to fetch data from our API.