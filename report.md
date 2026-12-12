---
layout: default
title: Request Image Removal
permalink: /report/
description: Ask TracKing to remove an intimate image shared without consent.
---

# Request image removal

Use this form to ask us to remove an intimate image or video of you (or of someone you're authorized to act for) that was shared in TracKing without consent, including images that were faked or made with AI. We remove valid requests within 48 hours, along with any copies we find.

If the image shows someone under 18, we also report it to the National Center for Missing & Exploited Children, as the law requires. If anyone is in danger, contact local emergency services first. For anything else, see [Support](/support/).

<form action="https://formsubmit.co/brandonburnsdev@gmail.com" method="POST" id="removal-form">
  <input type="hidden" name="_subject" value="TracKing image removal request">
  <input type="hidden" name="_next" value="https://trackingreps.com/thanks/">
  <input type="hidden" name="_template" value="table">
  <input type="hidden" name="request_number" id="request-number">
  <input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="row">
    <div><label for="r-name">Your name</label><input id="r-name" name="name" autocomplete="name" required></div>
    <div><label for="r-email">Email</label><input id="r-email" type="email" name="email" autocomplete="email" required></div>
  </div>
  <div class="row">
    <div>
      <label for="r-who">The image shows</label>
      <select id="r-who" name="image_shows" required>
        <option value="">Choose one</option>
        <option>Me</option>
        <option>Someone I'm authorized to act for (like my child)</option>
      </select>
    </div>
    <div><label for="r-team">Team name (if you know it)</label><input id="r-team" name="team"></div>
  </div>
  <label for="r-where">Where is it? Tell us the chat, who sent it, and about when, so we can find it.</label>
  <textarea id="r-where" name="where_it_is" required></textarea>
  <p>
    <label><input type="checkbox" name="statement" value="I believe in good faith that this image was shared without consent." required style="width:auto;margin-right:8px">I believe in good faith that this image was shared without consent.</label>
  </p>
  <label for="r-sign">Signature (type your full name)</label>
  <input id="r-sign" name="signature" required>
  <p><small>We use what you send only to handle this request. Don't attach the image.</small></p>
  <button class="btn btn-primary" type="submit">Send request</button>
</form>

<script>
  // A request number to quote in follow-ups, e.g. TK-20261212-4F7Q.
  document.getElementById('removal-form').addEventListener('submit', function () {
    var d = new Date();
    var day = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    var tag = Math.random().toString(36).slice(2, 6).toUpperCase();
    document.getElementById('request-number').value = 'TK-' + day + '-' + tag;
  });
</script>
