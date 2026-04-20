import Header from "./components/Header";
import Post from "./components/Posts"; 
import SideMenu from "./components/SideMenu";
import "./App.css";
function App() {
  return (
    <div className="App">
      <Header />
      <main className="container" style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <div className="posts-container" style={{ width: '60%' }}>
          <Post title="This is the post Title" body="This is the post body" />
          <Post title="This is the post Title" body="This is the post body" />
          <Post title="This is the post Title" body="This is the post body" />
          <Post title="This is the post Title" body="This is the post body" />
          <Post title="This is the post Title" body="This is the post body" />
          <Post title="This is the post Title" body="This is the post body" />
          <Post title="This is the post Title" body="This is the post body" />
          <Post title="This is the post Title" body="This is the post body" />
          <Post title="This is the post Title" body="This is the post body" />
          <Post title="This is the post Title" body="This is the post body" />
          <Post title="This is the post Title" body="This is the post body" />
          <Post title="This is the post Title" body="This is the post body" />
          <Post title="This is the post Title" body="This is the post body" />
          <Post title="This is the post Title" body="This is the post body" />
          <Post title="This is the post Title" body="This is the post body" />
          <Post title="This is the post Title" body="This is the post body" />
        </div>
        <SideMenu />
      </main>
    </div>
  );
}

export default App;