<template>
         <header>
      <nav class="navbar navbar-expand-lg navbar-light"  style="background-color: #ffff;">
        <div class="container">
          <router-link to="/" class="navbar-brand">
            <h6>
              <i class="fas fa-tooth"></i>
              BrightSmile
            </h6>
          </router-link>
          <button
            class="navbar-toggler"
            type="button"
            data-toggle="collapse"
            data-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav ml-auto">
              <li class="nav-item">
                <router-link to="/" class="nav-link">Home</router-link>
              </li>
              <li class="nav-item">
                <router-link to="/Services" class="nav-link"
                  >Services</router-link
                >
              </li>
              <li class="nav-item">
                <router-link to="/department" class="nav-link"
                  >Departments</router-link
                >
              </li>
              <li class="nav-item">
                <router-link to="/team" class="nav-link">Team</router-link>
              </li>
              <li class="nav-item">
                <router-link to="/before&after" class="nav-link"
                  >Before&After</router-link
                >
              </li>
              <li class="nav-item">
                <router-link to="/reviews" class="nav-link"
                  >Reviews</router-link
                >
              </li>
              <li class="nav-item">
                <router-link to="/contact-us" class="nav-link"
                  >Contact Us</router-link
                >
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
</template>



