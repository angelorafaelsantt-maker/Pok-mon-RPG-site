export default {
  fetch(request, env) {
    return env.EVOLINK_ORIGIN.fetch(request);
  }
};
