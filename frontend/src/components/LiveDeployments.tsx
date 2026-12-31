import { Cloud, ExternalLink, Globe } from "lucide-react";
import { EXTERNAL_LINK_REL } from "../data/profile";
import { deploymentStatusLabels, deployments } from "../data/deployments";
import "./LiveDeployments.css";

export default function LiveDeployments() {
  return (
    <section className="section" id="deployments" aria-labelledby="deployments-title">
      <header>
        <p className="eyebrow">Live deployments</p>
        <h2 id="deployments-title">Applications deployed online</h2>
        <p>
          Production URLs and hosting details appear here once each application is live. Placeholders below mark what you
          can fill in from your deployment dashboards.
        </p>
      </header>
      <div className="deployments__grid">
        {deployments.map((app) => {
          const isLive = app.status === "live" && app.url && !app.urlPlaceholder;
          return (
            <article className="deployment-card panel" key={app.id}>
              <div className="deployment-card__head">
                <span className="deployment-card__icon" aria-hidden="true">
                  <Globe size={18} />
                </span>
                <span className={`deployment-card__status deployment-card__status--${app.status}`}>
                  {deploymentStatusLabels[app.status]}
                </span>
              </div>
              <h3>{app.name}</h3>
              <dl className="deployment-card__details">
                <div>
                  <dt>Live URL</dt>
                  <dd>
                    {isLive ? (
                      <a href={app.url} target="_blank" rel={EXTERNAL_LINK_REL}>
                        {app.url}
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    ) : (
                      <em>Add your live website URL</em>
                    )}
                  </dd>
                </div>
                <div>
                  <dt>
                    <Cloud size={14} aria-hidden="true" /> Hosting
                  </dt>
                  <dd>{app.hosting}</dd>
                </div>
              </dl>
              <div className="deployment-card__tags">
                {app.tech.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              {app.notes ? <p className="deployment-card__note">{app.notes}</p> : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}